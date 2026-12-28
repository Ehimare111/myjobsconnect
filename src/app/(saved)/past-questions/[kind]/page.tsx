import type { Metadata } from "next";
import ChannelCard from "@/components/ChannelCard";
import Guide from "@/components/Guide";
import { CIVIL_SERVICE_GUIDE } from "@/lib/guides/pages";
import { notFound } from "next/navigation";
import PastQuestionList from "@/components/PastQuestionList";
import GradPastQuestions, { GRAD_PQ } from "@/components/GradPastQuestions";
import { withYear } from "@/lib/landings";
import type { Job } from "@/lib/jobs";
import { supabaseConfigured } from "@/lib/supabase/server";
import { CATEGORIES } from "@/lib/posts";
import { publicClient, publishedPosts } from "@/lib/postsData";
import CompanyPastQuestions, { companyPQTitle } from "@/components/CompanyPastQuestions";
import { COMPANY_PQ, isCompanyPQ } from "@/lib/companyPQ";

export const revalidate = 300;

const PAGES = {
  "graduate-trainee": {
    title: "Graduate trainee past questions and answers",
    intro: "Prepare for graduate trainee aptitude tests and interviews at banks, oil and gas companies, FMCGs and consulting firms. Practise numerical, verbal and logical reasoning questions, and see the interview questions candidates were asked.",
    description: "Free graduate trainee past questions and answers for Nigerian aptitude tests and interviews: numerical, verbal and logical reasoning.",
  },
  "civil-service": {
    title: "Civil service past questions and answers",
    intro: "Prepare for federal and state civil service recruitment exams and interviews in Nigeria. Practise general knowledge, current affairs, English and aptitude questions from past exams.",
    description: "Free Nigerian civil service past questions and answers for federal and state recruitment exams and interviews.",
  },
} as const;
type Kind = keyof typeof PAGES;
const isKind = (k: string): k is Kind => k in PAGES;

export function generateStaticParams() {
  return [...Object.keys(PAGES), ...Object.keys(COMPANY_PQ)].map((kind) => ({ kind }));
}

export async function generateMetadata({ params }: PageProps<"/past-questions/[kind]">): Promise<Metadata> {
  const { kind } = await params;
  if (isCompanyPQ(kind)) {
    const title = companyPQTitle(kind);
    const description = kind === "study-packs"
      ? "Download GMAT, Dragnet and Workforce past questions (PDF) and learn how to study and prepare before your aptitude test and job interview in Nigeria."
      : `Download ${COMPANY_PQ[kind].name} past questions and answers (PDF) for the graduate trainee aptitude test: numerical, verbal and logical reasoning, recruitment stages and tips.`;
    return { title: { absolute: `${title} | myjobsconnect` }, description, alternates: { canonical: `/past-questions/${kind}` }, openGraph: { title, description, url: `/past-questions/${kind}` } };
  }
  if (!isKind(kind)) return {};
  if (kind === "graduate-trainee") {
    const title = withYear(GRAD_PQ.title);
    return { title: { absolute: `${title} | myjobsconnect` }, description: GRAD_PQ.description, alternates: { canonical: CATEGORIES[kind].path },
      openGraph: { title, description: GRAD_PQ.description, url: CATEGORIES[kind].path } };
  }
  return { title: PAGES[kind].title, description: PAGES[kind].description, alternates: { canonical: CATEGORIES[kind].path } };
}

export default async function PastQuestions({ params }: PageProps<"/past-questions/[kind]">) {
  const { kind } = await params;
  if (isCompanyPQ(kind)) {
    const c = COMPANY_PQ[kind];
    const all = await publishedPosts("graduate-trainee");
    const posts = all.filter((p) => c.match.test(p.title));
    const related = all.filter((p) => !c.match.test(p.title) && (c.relatedMatch ? c.relatedMatch.test(p.title) : false));
    let jobs: Job[] = [];
    if (supabaseConfigured) {
      const supabase = publicClient();
      const now = new Date().toISOString();
      const { data, error } = await supabase.from("jobs").select("*").eq("status", "live").gt("expires_at", now)
        .or(c.jobsLike.map((n) => `company.ilike.%${n}%`).join(",")).order("created_at", { ascending: false }).limit(5);
      if (error) throw error; // Keep the last good copy instead of saving a page without jobs.
      jobs = (data ?? []) as Job[];
      if (!jobs.length) {
        const { data: grad, error: gradError } = await supabase.from("jobs").select("*").eq("status", "live").gt("expires_at", now)
          .eq("level", "Graduate trainee").order("created_at", { ascending: false }).limit(5);
        if (gradError) throw gradError;
        jobs = (grad ?? []) as Job[];
      }
    }
    return <CompanyPastQuestions slug={kind} posts={posts} related={related} jobs={jobs} />;
  }
  if (!isKind(kind)) notFound();
  const posts = await publishedPosts(kind);
  if (kind === "graduate-trainee") {
    let jobs: Job[] = [];
    if (supabaseConfigured) {
      const supabase = publicClient();
      const { data, error } = await supabase.from("jobs").select("*").eq("status", "live").gt("expires_at", new Date().toISOString())
        .eq("level", "Graduate trainee").order("created_at", { ascending: false }).limit(5);
      if (error) throw error; // Keep the last good copy instead of saving a page without jobs.
      jobs = (data ?? []) as Job[];
    }
    return <GradPastQuestions posts={posts} jobs={jobs} />;
  }
  return (
    <div className="wrap page">
      <h1>{PAGES[kind].title}</h1>
      <p className="lead">{PAGES[kind].intro}</p>
      <PastQuestionList posts={posts} empty="New past questions are coming soon. Check back shortly." />
      <ChannelCard place="channel-past-questions" />
      {kind === "civil-service" && <Guide sections={CIVIL_SERVICE_GUIDE} />}
    </div>
  );
}
