import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostList from "@/components/PostList";
import { CATEGORIES } from "@/lib/posts";
import { publishedPosts } from "@/lib/postsData";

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
  return Object.keys(PAGES).map((kind) => ({ kind }));
}

export async function generateMetadata({ params }: PageProps<"/past-questions/[kind]">): Promise<Metadata> {
  const { kind } = await params;
  if (!isKind(kind)) return {};
  return { title: PAGES[kind].title, description: PAGES[kind].description, alternates: { canonical: CATEGORIES[kind].path } };
}

export default async function PastQuestions({ params }: PageProps<"/past-questions/[kind]">) {
  const { kind } = await params;
  if (!isKind(kind)) notFound();
  const posts = await publishedPosts(kind);
  return (
    <div className="wrap page">
      <h1>{PAGES[kind].title}</h1>
      <p className="lead">{PAGES[kind].intro}</p>
      <PostList posts={posts} empty="New past questions are coming soon. Check back shortly." />
    </div>
  );
}
