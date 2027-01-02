"use server";
import { extractScholarship } from "@/lib/scholarshipExtract";
import { addDays, endOfLagosDay, lagosDay } from "@/lib/jobs";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import type { FormState } from "@/components/JobForm";
import { requireAdmin } from "@/lib/admin";
import { parseJobForm } from "@/lib/jobForm";
import { getIndustries, INDUSTRIES_TAG } from "@/lib/industries";
import { expandJob, extractJob, type JobDraft, type JobFacts } from "@/lib/jobExtract";
import { LinkError, readPage } from "@/lib/pageText";
import { isCategory, PDF_BUCKET, slugify } from "@/lib/posts";
import { pingIndexNow } from "@/lib/indexNow";
import { sendEmail } from "@/lib/email";
import { offerEmail, offerRecipients, OFFER_REPLY_TO, OFFER_SUBJECT, type OfferAccount } from "@/lib/featuredOffer";
import { refreshAllJobPages, refreshJobPage } from "@/lib/refreshJobs";
import { announceJobToGoogle, googleReceived, sendToGoogle } from "@/lib/googleIndexing";

/** Rebuilds the saved public pages (articles, scholarships, past questions …). The path has to name the (saved) folder. */
const refreshSavedPages = () => revalidatePath("/(saved)", "layout");
const refresh = () => { revalidatePath("/admin", "layout"); revalidatePath("/"); };

export async function saveJob(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await requireAdmin();
  const parsed = parseJobForm(form, await getIndustries(), { allowLink: true, requireSalary: false });
  if ("error" in parsed) return parsed;
  const id = String(form.get("id") ?? "");
  if (id) {
    const { error } = await supabase.from("jobs").update(parsed.fields).eq("id", id);
    if (error) return { error: "Couldn't save the changes. Please try again." };
    refresh();
    refreshJobPage(id);
    pingIndexNow([`/jobs/${id}`]);
    announceJobToGoogle(id);
    return { ok: "Changes saved." };
  }
  const { data, error } = await supabase.from("jobs").insert({ ...parsed.fields, employer_id: user.id }).select("id").single();
  if (error?.code === "42501") return { error: "Your account hasn't been verified to post jobs yet. Ask the site owner to verify it." };
  if (error) return { error: "Couldn't publish the job. Please try again." };
  refresh();
  refreshJobPage(data.id);
  pingIndexNow([`/jobs/${data.id}`, "/"]);
  announceJobToGoogle(data.id);
  redirect(`/admin/jobs/${data.id}?created=1`);
}

export async function setJobStatus(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const status = String(form.get("status"));
  if (!["live", "closed", "hidden"].includes(status)) return;
  const patch: Record<string, string> = { status };
  if (status === "live") {
    // Keep a closing date that is still ahead; otherwise reopen for 30 more days.
    const { data: cur } = await supabase.from("jobs").select("expires_at").eq("id", id).maybeSingle();
    if (!cur || new Date(cur.expires_at) <= new Date()) patch.expires_at = endOfLagosDay(addDays(lagosDay(), 30));
  }
  await supabase.from("jobs").update(patch).eq("id", id);
  refresh();
  refreshAllJobPages();
  pingIndexNow([`/jobs/${id}`]);
  announceJobToGoogle(id, status === "hidden" ? "URL_DELETED" : "URL_UPDATED");
}

// Email the featured-jobs offer to employer accounts, one at a time.
export async function sendFeaturedOffer(form: FormData) {
  const { supabase } = await requireAdmin();
  const audience = form.get("to") === "posted" ? "posted" : "all";
  const { data } = await supabase.rpc("admin_list_users");
  const list = offerRecipients((data ?? []) as OfferAccount[], audience);
  let sent = 0;
  for (const a of list) {
    if (await sendEmail({ to: a.email, subject: OFFER_SUBJECT, html: offerEmail(a), replyTo: OFFER_REPLY_TO })) sent++;
    await new Promise((r) => setTimeout(r, 600)); // stay under the email provider's rate limit
  }
  redirect(`/admin/offer?to=${audience}&sent=${sent}&of=${list.length}`);
}

// Pin a job to the top of the lists for a number of days (0 stops featuring it).
export async function featureJob(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const days = Number(form.get("days"));
  if (![0, 7, 14, 30].includes(days)) return;
  const until = days ? endOfLagosDay(addDays(lagosDay(), days)) : null;
  await supabase.from("jobs").update({ featured_until: until }).eq("id", id);
  refresh();
  refreshAllJobPages();
  revalidatePath(`/admin/jobs/${id}`);
}

export async function deleteJob(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const { data: apps } = await supabase.from("applications").select("cv_path").eq("job_id", id);
  if (apps?.length) await supabase.storage.from("cvs").remove(apps.map((a) => a.cv_path));
  await supabase.from("jobs").delete().eq("id", id);
  refresh();
  refreshAllJobPages();
  pingIndexNow([`/jobs/${id}`]);
  announceJobToGoogle(id, "URL_DELETED");
  if (form.get("back")) redirect("/admin");
}

export async function accountAction(form: FormData) {
  const { supabase } = await requireAdmin();
  const target = String(form.get("id"));
  const op = String(form.get("op"));
  const call =
    op === "ban" ? supabase.rpc("admin_set_banned", { target, ban: true }) :
    op === "unban" ? supabase.rpc("admin_set_banned", { target, ban: false }) :
    op === "make_admin" ? supabase.rpc("admin_set_admin", { target, make_admin: true }) :
    op === "remove_admin" ? supabase.rpc("admin_set_admin", { target, make_admin: false }) :
    op === "approve" ? supabase.rpc("admin_set_approved", { target, approve: true }) :
    op === "unapprove" ? supabase.rpc("admin_set_approved", { target, approve: false }) :
    op === "delete" ? supabase.rpc("admin_delete_user", { target }) : null;
  if (call) {
    const { error } = await call;
    if (error) redirect(`/admin/accounts?error=${encodeURIComponent(error.message)}`);
  }
  // Banning or deleting an account also takes its jobs down.
  if (op === "ban" || op === "delete") refreshAllJobPages();
  if (form.get("back") === "verify") { revalidatePath("/admin/verify"); redirect("/admin/verify"); }
  refresh();
}

const count = (v: FormDataEntryValue | null) => Math.min(10_000_000, Math.max(0, Math.floor(Number(v) || 0)));

// Homepage numbers: saved by hand here, shown on the site only while published.
export async function saveSiteStats(form: FormData) {
  const { supabase } = await requireAdmin();
  const publish = form.get("intent") === "publish";
  await supabase.from("site_stats").update({
    open_jobs: count(form.get("open_jobs")),
    employers: count(form.get("employers")),
    added_today: count(form.get("added_today")),
    published: publish,
    updated_at: new Date().toISOString(),
  }).eq("id", 1);
  refresh();
}

// Blog posts and past questions.
export async function savePost(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const title = String(form.get("title") ?? "").trim();
  const slug = slugify(String(form.get("slug") ?? "").trim() || title);
  const category = String(form.get("category") ?? "blog");
  const excerpt = String(form.get("excerpt") ?? "").trim();
  const body = String(form.get("body") ?? "").trim();
  const publish = form.get("intent") === "publish";
  if (title.length < 3) return { error: "Please add a title." };
  if (!slug) return { error: "Please add a web address (slug) using letters and numbers." };
  if (!isCategory(category)) return { error: "Choose where this post goes." };
  if (excerpt.length > 300) return { error: "Keep the summary under 300 characters." };
  if (publish && body.length < 50) return { error: "Write a bit more before publishing (at least 50 characters)." };

  const { data: existing } = id ? await supabase.from("posts").select("published_at").eq("id", id).maybeSingle() : { data: null };
  const now = new Date().toISOString();
  const fields = {
    title, slug, category, excerpt, body,
    published: publish,
    published_at: publish ? existing?.published_at ?? now : existing?.published_at ?? null,
    updated_at: now,
  };
  const res = id
    ? await supabase.from("posts").update(fields).eq("id", id).select("id").single()
    : await supabase.from("posts").insert({ ...fields, author_id: user.id }).select("id").single();
  if (res.error) {
    if (res.error.code === "23505") return { error: "Another post already uses that web address. Change the slug." };
    return { error: "Couldn't save the post. Please try again." };
  }
  revalidatePath("/admin/posts");
  refreshSavedPages();
  revalidatePath("/sitemap.xml");
  if (publish) pingIndexNow([`/blog/${slug}`]);
  // New posts, and anything just published, go to the edit page, which shows the share buttons.
  if (!id || publish) redirect(`/admin/posts/${res.data.id}?saved=1`);
  return { ok: publish ? "Published. It's live on the site." : "Saved as a draft. Only admins can see it." };
}

export async function deletePost(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(form.get("id"));
  const { data: file } = await supabase.from("post_files").select("path").eq("post_id", id).maybeSingle();
  if (file) await supabase.storage.from(PDF_BUCKET).remove([file.path]);
  await supabase.from("posts").delete().eq("id", id);
  revalidatePath("/admin/posts");
  refreshSavedPages();
  redirect("/admin/posts");
}

// Industries.
function refreshIndustries() {
  updateTag(INDUSTRIES_TAG);
  revalidatePath("/", "layout");
}

export async function addIndustry(_: FormState, form: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const name = String(form.get("name") ?? "").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > 60) return { error: "Industry names should be 2 to 60 characters." };
  const { data: last } = await supabase.from("industries").select("sort").neq("name", "Other").order("sort", { ascending: false }).limit(1).maybeSingle();
  const { error } = await supabase.from("industries").insert({ name, sort: (last?.sort ?? 0) + 1 });
  if (error) return { error: error.code === "23505" ? `"${name}" is already on the list.` : "Couldn't add the industry. Has the industries SQL been run?" };
  refreshIndustries();
  return { ok: `Added "${name}".` };
}

export async function removeIndustry(form: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("industries").delete().eq("name", String(form.get("name")));
  refreshIndustries();
}

// Fill the job form from a pasted advert.
export async function readAdvert(text: string): Promise<{ draft?: JobDraft; error?: string }> {
  await requireAdmin();
  const advert = text.trim();
  if (advert.length < 40) return { error: "Paste the whole job advert (at least a few lines)." };
  try {
    return { draft: await extractJob(advert, await getIndustries()) };
  } catch (e) {
    console.error("readAdvert failed", e);
    return { error: "Couldn't read the advert right now. Please try again, or fill in the form yourself." };
  }
}

// Write a fuller description for a short job post (admin reviews it before saving).
export async function expandJobText(f: JobFacts): Promise<{ description?: string; requirements?: string[]; error?: string }> {
  await requireAdmin();
  if (!f.title?.trim()) return { error: "Add the job title first." };
  try {
    return await expandJob(f);
  } catch (e) {
    console.error("expandJobText failed", e);
    return { error: "Couldn't write the description right now. Please try again." };
  }
}

export async function scholarshipFromText(text: string): Promise<{ title?: string; excerpt?: string; body?: string; error?: string }> {
  await requireAdmin();
  if (text.trim().length < 80) return { error: "Paste the full scholarship details first." };
  try {
    return await extractScholarship(text);
  } catch (e) {
    console.error("scholarshipFromText failed", e);
    return { error: "Couldn't sort the text right now. Please try again." };
  }
}

const postPaths = (slug?: string) => {
  revalidatePath("/admin/posts", "layout");
  refreshSavedPages();
  if (slug) revalidatePath(`/blog/${slug}`);
};

/** Records a PDF the admin's browser has just uploaded to storage, replacing any earlier one. */
export async function attachPdf(postId: string, path: string, name: string, size: number): Promise<{ error?: string }> {
  const { supabase } = await requireAdmin();
  if (!path.startsWith(`${postId}/`) || !/\.pdf$/i.test(path)) return { error: "That upload doesn't belong to this post." };
  const { data: old } = await supabase.from("post_files").select("path").eq("post_id", postId).maybeSingle();
  const saved = await supabase.from("post_files").upsert({ post_id: postId, path, size_bytes: size, uploaded_at: new Date().toISOString() });
  if (saved.error) return { error: "Couldn't save the PDF. Has the PDF setup SQL been run?" };
  const label = name.replace(/[\r\n]/g, " ").trim().slice(0, 120) || "Download.pdf";
  const { data: post } = await supabase.from("posts").update({ pdf_name: label }).eq("id", postId).select("slug").single();
  if (old && old.path !== path) await supabase.storage.from(PDF_BUCKET).remove([old.path]);
  postPaths(post?.slug);
  return {};
}

/** Creates or updates a past-questions post (title + optional short description). Publishing waits for a PDF. */
export async function savePastQuestion(input: { id?: string; title: string; category: string; excerpt: string; publish: boolean }): Promise<{ id?: string; error?: string }> {
  const { supabase, user } = await requireAdmin();
  const title = input.title.trim();
  const excerpt = input.excerpt.trim();
  if (title.length < 3) return { error: "Please add a title." };
  if (input.category !== "graduate-trainee" && input.category !== "civil-service") return { error: "Choose graduate trainee or civil service." };
  if (excerpt.length > 300) return { error: "Keep the description under 300 characters." };
  const now = new Date().toISOString();
  const fields = {
    title, category: input.category, excerpt,
    body: excerpt || `Download the ${title} PDF below. Enter your details and the download starts straight away.`,
    updated_at: now,
    ...(input.publish ? { published: true } : {}),
  };
  if (input.id) {
    const { data: existing } = await supabase.from("posts").select("published_at, slug").eq("id", input.id).maybeSingle();
    if (!existing) return { error: "That post no longer exists." };
    const { error } = await supabase.from("posts").update({ ...fields, ...(input.publish ? { published_at: existing.published_at ?? now } : {}) }).eq("id", input.id);
    if (error) return { error: "Couldn't save. Please try again." };
    postPaths(existing.slug);
    revalidatePath("/sitemap.xml");
    return { id: input.id };
  }
  const base = slugify(title) || "past-questions";
  for (const slug of [base, `${base}-${Math.random().toString(36).slice(2, 6)}`]) {
    const res = await supabase.from("posts").insert({ ...fields, slug: slug.slice(0, 90), published: false, author_id: user.id }).select("id").single();
    if (!res.error) return { id: res.data.id };
    if (res.error.code !== "23505") return { error: "Couldn't save. Please try again." };
  }
  return { error: "A post with that title already exists. Change the title slightly." };
}

/** Removes a past-questions post that never got its PDF (e.g. the upload failed). */
export async function discardUnpublished(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("posts").delete().eq("id", id).eq("published", false);
}

/** Reads a job advert from a web link and returns the job form fields, plus the page address. */
export async function readAdvertLink(link: string): Promise<{ draft?: JobDraft; url?: string; error?: string }> {
  await requireAdmin();
  try {
    const page = await readPage(link);
    const draft = await extractJob(page.text, await getIndustries());
    if (!draft.title || draft.description.length < 30) return { error: "Couldn't find a job advert on that page. Copy and paste the advert text instead." };
    return { draft, url: page.url };
  } catch (e) {
    if (e instanceof LinkError) return { error: e.message };
    console.error("readAdvertLink:", e);
    return { error: "Couldn't read that link right now. Try again, or copy and paste the advert text." };
  }
}

export type IndexState = { msg?: string; error?: string };

/** Sends every open job to Google's Indexing API in one go (Google allows 200 a day). */
export async function sendAllJobsToGoogle(): Promise<IndexState> {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("jobs").select("id").eq("status", "live").gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(150);
  const ids = (data ?? []).map((j) => j.id as string);
  if (!ids.length) return { msg: "No open jobs to send." };
  const r = await sendToGoogle(ids);
  if (r.ok === ids.length) return { msg: `Sent all ${r.ok} open jobs to Google.` };
  if (r.error?.startsWith("429")) return { error: `Google accepted ${r.ok} of ${ids.length}. Google's daily limit is used up (new jobs you post are sent automatically and count towards it). It resets at 9 AM Nigerian time. Try again after that.` };
  return { error: `Google accepted ${r.ok} of ${ids.length}. ${r.error ?? ""}`.trim() };
}

export type ReceivedState = { rows?: { id: string; title: string; received: string }[]; error?: string };

/** Asks Google which of the 10 newest open jobs it has received from us, and when. */
export async function checkGoogleReceived(): Promise<ReceivedState> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("jobs").select("id, title").eq("status", "live").gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(10);
  if (error) return { error: "Couldn't load the jobs. Please try again." };
  const jobs = (data ?? []) as { id: string; title: string }[];
  const r = await googleReceived(jobs.map((j) => j.id));
  const when = (time: string) => new Date(time).toLocaleString("en-NG", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" });
  return {
    rows: jobs.filter((j) => j.id in r.received).map((j) => ({ ...j, received: r.received[j.id] ? `Received ${when(r.received[j.id]!)}` : "Not received" })),
    error: r.error,
  };
}
