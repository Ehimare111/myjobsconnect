"use server";
import { createClient } from "@/lib/supabase/server";
import { cleanPhone } from "@/lib/jobs";
import { PDF_BUCKET } from "@/lib/posts";

export type DownloadState = { error?: string; url?: string };

/** Saves the visitor's details, then hands back the PDF's download link. */
export async function requestDownload(_: DownloadState, form: FormData): Promise<DownloadState> {
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const postId = v("post_id");
  const name = v("name"), email = v("email"), phone = v("phone");
  if (name.length < 2) return { error: "Please enter your name." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Please enter a valid email address." };
  if (!cleanPhone(phone)) return { error: "Please enter a valid phone number, e.g. 0803 123 4567." };
  if (!/^[0-9a-f-]{36}$/i.test(postId)) return { error: "This download isn't available." };

  const supabase = await createClient();
  const { data: path, error } = await supabase.rpc("record_download", { p_post: postId, p_name: name, p_email: email, p_phone: phone });
  if (error) {
    console.error("record_download:", error.message);
    return { error: "Couldn't start the download. Please try again." };
  }
  if (!path) return { error: "This download isn't available any more." };
  const { data } = supabase.storage.from(PDF_BUCKET).getPublicUrl(String(path), { download: v("file_name") || true });
  return { url: data.publicUrl };
}
