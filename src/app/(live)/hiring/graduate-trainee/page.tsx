import type { Metadata } from "next";
import Link from "next/link";
import SetupNotice from "@/components/SetupNotice";
import MetaPixel from "@/components/MetaPixel";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import ApplyLink from "@/app/(saved)/jobs/[id]/ApplyLink";
import { closingDate, type Job } from "@/lib/jobs";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";

/**
 * Landing page for the Facebook/Instagram ad for Limeswood's Graduate Trainee Programme 2027.
 * Applications are made on Limeswood's own website: the Apply button opens the details form
 * (a pixel Lead), then the employer's application page in a new tab.
 */
const JOB_ID = "9db202a8-8a00-4400-a02c-f6b5af516962";
const FALLBACK_URL = "https://limeswood.com.ng/graduate-trainee-application/";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Graduate Trainee Programme 2027, Limeswood (Lagos)",
  description: "Limeswood's 12-month Graduate Trainee Programme is open: Project Management & Engineering, Commercial & Business Development, or Finance & Procurement. Apply now.",
  robots: { index: false },
  openGraph: {
    title: "Graduate Trainee Programme 2027: applications open",
    description: "Three tracks: Project Management & Engineering, Commercial & Business Development, Finance & Procurement. Apply now.",
    images: ["/logo.png"],
  },
};

const TRACKS = [
  { name: "Project Management & Engineering", text: "For graduates who enjoy technical challenges and coordinating complex project work." },
  { name: "Commercial & Business Development", text: "For graduates drawn to clients, new business opportunities and how engineering services are sold." },
  { name: "Finance & Procurement", text: "For graduates interested in financial planning, sourcing and purchasing on major projects." },
];

export default async function GraduateTraineeLanding() {
  if (!supabaseConfigured) return <SetupNotice />;
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("*").eq("id", JOB_ID).maybeSingle();
  const job = data as Job | null;
  const open = !!job && job.status === "live" && new Date(job.expires_at) > new Date();
  const url = job?.apply_url || FALLBACK_URL;
  const apply = open
    ? <ApplyLink jobId={JOB_ID} url={url} />
    : <p className="err">This programme is no longer taking applications here. <Link prefetch={false} href="/">See other jobs</Link>.</p>;

  return (
    <>
      <MetaPixel content={{ name: "Graduate Trainee Programme, Limeswood", category: "Graduate trainee", id: JOB_ID }} />
      <section className="adhero">
        <div className="wrap">
          <span className="adbadge">Applications open</span>
          <h1>Graduate Trainee Programme 2027</h1>
          <p className="adsub">Limeswood · 12-month programme in Lagos</p>
          <div className="adtags">
            <span>📍 Lagos</span><span>Full-time</span><span>Graduate trainee</span><span>3 career tracks</span>
          </div>
          {job && <p className="adpay" style={{ fontSize: 22 }}>Closing date: {closingDate(job.expires_at)}</p>}
          {open && <a className="btn sun" href="#apply">See who can apply and apply →</a>}
        </div>
      </section>

      <div className="wrap detail">
        <div>
          <h2>About the programme</h2>
          <p className="prose">
            Limeswood is opening applications for its Graduate Trainee Programme in 2027. It is a 12-month programme for recent
            graduates who want to start a career in project management, engineering and the business around it, with
            hands-on experience in the oil and gas and engineering sector, structured learning and mentoring. Strong trainees may
            be offered a job at the end of the programme.
          </p>
          <h2>Choose your track</h2>
          <ul>
            {TRACKS.map((t) => <li key={t.name}><strong>{t.name}:</strong> {t.text}</li>)}
          </ul>
          <h2>Who can apply</h2>
          <ul>
            <li>At least a Second Class Upper (2:1) degree from a Nigerian university</li>
            <li>NYSC completed by November 2025</li>
            <li>Your CV, degree certificate (or statement of result) and NYSC certificate ready to upload</li>
            <li>Strong analytical, problem-solving and communication skills, and leadership potential</li>
          </ul>
          <p className="prose">Limeswood sets the full eligibility rules. Read them on its application page before you apply.</p>
          <h2>How to apply</h2>
          <p className="prose">
            Tap <strong>Apply for this job</strong>, fill in your name, phone and email, and we&apos;ll open Limeswood&apos;s application page in
            a new tab. You apply directly to Limeswood; myjobsconnect is a job board and is not part of the selection.
          </p>
          <p className="note">Never pay an employer or agent to get a job. Genuine graduate programmes don&apos;t charge for applications, tests or interviews. <Link prefetch={false} href="/terms">Report a problem</Link>.</p>
        </div>
        <div>
          <div className="box">
            <dl>
              <dt>Employer</dt><dd>Limeswood</dd>
              <dt>Location</dt><dd>Lagos</dd>
              <dt>Duration</dt><dd>12 months</dd>
              <dt>Level</dt><dd>Graduate trainee</dd>
              <dt>Minimum degree</dt><dd>2:1</dd>
              {job && <><dt>Closing date</dt><dd><strong>{closingDate(job.expires_at)}</strong></dd></>}
            </dl>
            <div id="apply">{apply}</div>
            <WhatsAppFollow />
          </div>
        </div>
      </div>
    </>
  );
}
