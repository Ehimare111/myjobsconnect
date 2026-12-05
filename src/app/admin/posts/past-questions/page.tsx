import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import PastQuestionForm from "../PastQuestionForm";

export default async function NewPastQuestions({ searchParams }: PageProps<"/admin/posts/past-questions">) {
  await requireAdmin();
  const kind = (await searchParams).section;
  return (
    <div style={{ maxWidth: 860 }}>
      <Link className="back" href="/admin/posts">← All posts</Link>
      <h1>Upload past questions</h1>
      <p className="co">Add a title, choose the section and the PDF, then publish. It goes live straight away.</p>
      <PastQuestionForm defaultCategory={kind === "civil-service" ? "civil-service" : "graduate-trainee"} />
    </div>
  );
}
