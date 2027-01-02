import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import PastQuestionForm from "../PastQuestionForm";
import BulkPastQuestions from "../BulkPastQuestions";

export default async function NewPastQuestions({ searchParams }: PageProps<"/admin/posts/past-questions">) {
  await requireAdmin();
  const sp = await searchParams;
  const kind = sp.section === "civil-service" ? "civil-service" : "graduate-trainee";
  const one = sp.mode === "one";
  return (
    <div style={{ maxWidth: 960 }}>
      <Link prefetch={false} className="back" href="/admin/posts">← All posts</Link>
      <h1>Upload past questions</h1>
      <div className="acts" style={{ marginBottom: 16 }}>
        <Link prefetch={false} className={`btn small ${one ? "ghost" : "blue"}`} href={`/admin/posts/past-questions?section=${kind}`}>Many at once</Link>
        <Link prefetch={false} className={`btn small ${one ? "blue" : "ghost"}`} href={`/admin/posts/past-questions?section=${kind}&mode=one`}>One with a description</Link>
      </div>
      {one ? (
        <>
          <p className="co">Add a title, choose the section and the PDF, then publish. It goes live straight away.</p>
          <PastQuestionForm defaultCategory={kind} />
        </>
      ) : (
        <>
          <p className="co">Choose the section, select all your PDFs at once, check the titles, then click Publish. Each file becomes its own page on the site.</p>
          <BulkPastQuestions defaultCategory={kind} />
        </>
      )}
    </div>
  );
}
