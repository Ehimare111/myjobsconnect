import type { Metadata } from "next";
import Link from "next/link";
import SetupNotice from "@/components/SetupNotice";
import MetaPixel from "@/components/MetaPixel";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import { closingDate, pay, type Job } from "@/lib/jobs";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import ApplyBox from "./ApplyBox";

/** Landing page for the Facebook/Instagram ad. Shows the job without the employer's name or phone. */
const JOB_ID = "01f4b763-91c4-4a4a-87af-5adca09d91ad";
const POSITIONS = 2;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "2 Cleaner jobs in Ibadan, ₦50,000/month",
  description: "We're hiring 2 full-time cleaners in Ibadan. Entry level, ₦50,000 a month. Apply free in 2 minutes.",
  robots: { index: false },
  openGraph: { title: "2 Cleaner jobs in Ibadan, ₦50,000/month", description: "Full-time, entry level. Apply free on myjobsconnect.", images: ["/logo.png"] },
};

export default async function CleanersIbadan() {
  if (!supabaseConfigured) return <SetupNotice />;
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("*").eq("id", JOB_ID).maybeSingle();
  const job = data as Job | null;
  const open = !!job && job.status === "live" && new Date(job.expires_at) > new Date();

  return (
    <>
      <MetaPixel content={{ name: "Cleaner, Ibadan", category: "Hospitality", id: JOB_ID }} />
      <section className="adhero">
        <div className="wrap">
          <span className="adbadge">Now hiring</span>
          <h1>Cleaners in Ibadan</h1>
          <p className="adsub">{POSITIONS} positions available</p>
          <div className="adtags">
            <span>📍 Ibadan, Oyo</span><span>Full-time</span><span>Entry level</span>
          </div>
          <p className="adpay">{job ? pay(job) : "₦50,000"} <small>/ month</small></p>
          {open && <a className="btn sun" href="#apply">Apply now, it&apos;s free</a>}
        </div>
      </section>

      <div className="wrap detail">
        <div>
          <h2>About the job</h2>
          <p className="prose">
            We&apos;re looking for {POSITIONS} reliable, hard-working cleaners to join a team in Ibadan. This is a full-time,
            entry-level job, so no experience is needed, just a good attitude and attention to detail.
          </p>
          <h2>What you&apos;ll do</h2>
          <ul>
            <li>Keep floors, rooms, toilets and common areas clean and tidy</li>
            <li>Dust, sweep, mop and take out waste every day</li>
            <li>Report anything broken or that needs attention</li>
          </ul>
          <h2>Who can apply</h2>
          <ul>
            <li>You live in Ibadan or can get to work there every day</li>
            <li>You&apos;re punctual, honest and can work with little supervision</li>
            <li>No experience or certificate is required</li>
          </ul>
          <h2>How to apply</h2>
          <p className="prose">Fill in the short form with your name, email and CV. Your application goes straight to the employer, and they&apos;ll contact shortlisted applicants.</p>
          <p className="note">Never pay an employer or agent to get a job. Genuine employers don&apos;t charge for interviews, training or uniforms. <Link href="/terms">Report a problem</Link>.</p>
        </div>
        <div>
          <div className="box">
            <dl>
              <dt>Salary</dt><dd>{job ? pay(job) : "₦50,000"}/month</dd>
              <dt>Location</dt><dd>Ibadan, Oyo</dd>
              <dt>Positions</dt><dd>{POSITIONS}</dd>
              <dt>Job type</dt><dd>Full-time</dd>
              <dt>Experience</dt><dd>Entry level</dd>
              {job && <><dt>Closing date</dt><dd><strong>{closingDate(job.expires_at)}</strong></dd></>}
            </dl>
            <div id="apply">{open ? <ApplyBox jobId={JOB_ID} title="Cleaner, Ibadan" /> : <p className="err">This job is no longer taking applications. <Link href="/">See other jobs</Link>.</p>}</div>
            <WhatsAppFollow />
          </div>
        </div>
      </div>
    </>
  );
}
