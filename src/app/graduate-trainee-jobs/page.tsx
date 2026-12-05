import type { Metadata } from "next";
import Link from "next/link";
import Landing from "@/components/Landing";

const PATH = "/graduate-trainee-jobs";
// The year follows the calendar, so the page stays current without edits.
const year = () => Number(new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos", year: "numeric" }));

export async function generateMetadata({ searchParams }: PageProps<"/graduate-trainee-jobs">): Promise<Metadata> {
  const page = Number((await searchParams).page) || 1;
  const y = year();
  return {
    title: `Graduate trainee jobs in Nigeria ${y}`,
    description: `Latest graduate trainee programmes and entry-level jobs in Nigeria for ${y}: banks, oil and gas, FMCG, telecoms, consulting and government. Apply free on myjobsconnect.`,
    alternates: { canonical: page > 1 ? `${PATH}?page=${page}` : PATH },
    openGraph: { title: `Graduate trainee jobs in Nigeria ${y}`, url: PATH, images: ["/logo.png"] },
  };
}

export default async function GraduateTraineeJobs({ searchParams }: PageProps<"/graduate-trainee-jobs">) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const y = year();
  return (
    <Landing
      path={PATH}
      page={page}
      h1={`Graduate trainee jobs in Nigeria ${y}`}
      intro={`The latest graduate trainee programmes, management trainee schemes and entry-level roles for fresh graduates and NYSC members across Nigeria. Updated every day, and always free to apply.`}
      jobFilter="level.eq.Graduate trainee,title.ilike.%graduate%,title.ilike.%trainee%"
      partner={{ keywords: "graduate trainee", location: "Nigeria" }}
      faqs={[
        { q: "What is a graduate trainee programme?", a: "A graduate trainee programme is a structured entry-level job for recent graduates. You are trained across different parts of the business, often for 6 to 24 months, before moving into a permanent role. Banks, oil and gas companies, FMCGs, telecoms and consulting firms in Nigeria run them every year." },
        { q: "Who can apply for graduate trainee jobs in Nigeria?", a: "Most programmes want a first degree (often a minimum of second class lower), completed NYSC or an exemption letter, and an age limit of around 26 to 28. Each employer sets its own rules, so read the requirements on every job carefully." },
        { q: `When do graduate trainee applications open in ${y}?`, a: "Many large employers open applications between January and April, with a second wave from August to October. Others recruit all year round. Check this page often, because the best programmes close quickly." },
        { q: "How do I prepare for the graduate trainee aptitude test?", a: "Most tests cover numerical reasoning, verbal reasoning and logical reasoning, timed. Practise with past questions, work on speed, and read up on the company before the interview." },
        { q: "Do I need to pay to apply?", a: "No. Applying on myjobsconnect is always free, and no genuine employer asks applicants to pay. If anyone asks you for money to get a job, report it to us." },
      ]}
      related={[
        { href: "/past-questions/graduate-trainee", label: "Graduate trainee past questions" },
        { href: "/cv-writing", label: "CV writing for graduates" },
        { href: "/?level=Entry+level", label: "Entry-level jobs" },
        { href: "/?industry=Banking+%26+Finance", label: "Banking jobs" },
        { href: "/?city=Lagos", label: "Jobs in Lagos" },
        { href: "/?city=Abuja", label: "Jobs in Abuja" },
        { href: "/?city=Remote", label: "Remote jobs" },
      ]}
    >
      <section className="tips">
        <h2>Getting a graduate trainee role in {y}</h2>
        <p>Graduate trainee places are some of the most competitive jobs in Nigeria, with thousands of applicants for a few dozen spots. A few things make a real difference:</p>
        <ul>
          <li><strong>Apply early.</strong> Many programmes close as soon as they have enough applicants, sometimes within days.</li>
          <li><strong>Keep your CV to two pages</strong> and put your degree, class of degree, NYSC status and any internships at the top. <Link href="/cv-writing">We can help with your CV.</Link></li>
          <li><strong>Practise aptitude tests.</strong> Most employers screen with timed numerical, verbal and logical reasoning tests. <Link href="/past-questions/graduate-trainee">Try our graduate trainee past questions.</Link></li>
          <li><strong>Never pay to apply.</strong> Real employers don&apos;t charge application or &ldquo;processing&rdquo; fees.</li>
        </ul>
      </section>
    </Landing>
  );
}
