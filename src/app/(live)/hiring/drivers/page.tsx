import type { Metadata } from "next";
import Link from "next/link";
import SetupNotice from "@/components/SetupNotice";
import MetaPixel from "@/components/MetaPixel";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import { closingDate, type Job } from "@/lib/jobs";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";

/** Landing page for the Facebook/Instagram driver ad: one ad, two cities, each linking to its own job. */
const JOBS = [
  { id: "7120a367-68a9-49e2-b413-d657f47b7df8", city: "Lagos", label: "Lagos", title: "Driver (Company Car and Staff Bus), Lagos" },
  { id: "e6b89fb1-3d1c-406d-90a1-0bcc794c2429", city: "Benin City", label: "Benin City, Edo", title: "Driver (Company Car and Staff Bus), Benin City" },
];

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Driver jobs in Lagos and Benin City, ₦200,000/month",
  description: "MJC Recruitment is hiring 10 full-time drivers (5 in Lagos, 5 in Benin City) for company cars and staff buses. ₦200,000 a month. Apply now.",
  robots: { index: false },
  openGraph: { title: "Driver jobs in Lagos and Benin City, ₦200,000/month", description: "10 full-time driver jobs: company cars and staff buses. Apply now.", images: ["/logo.png"] },
};

export default async function DriversLanding() {
  if (!supabaseConfigured) return <SetupNotice />;
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("*").in("id", JOBS.map((j) => j.id));
  const byId = new Map(((data ?? []) as Job[]).map((j) => [j.id, j]));
  const isOpen = (j?: Job) => !!j && j.status === "live" && new Date(j.expires_at) > new Date();
  const cities = JOBS.map((c) => ({ ...c, job: byId.get(c.id) }));
  // Each button opens the details form right here (the site-wide Apply gate), then the VIP offer,
  // then the city's job page, where sending a CV is optional.
  const buttons = (cls: string) => (
    <div>
      <p style={{ margin: "0 0 8px", fontWeight: 700 }}>Where do you live? Tap your city to apply:</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {cities.map((c) => isOpen(c.job)
          ? <Link prefetch={false} key={c.id} className={cls} href={`/jobs/${c.id}#apply`} data-gate={c.title} data-job={c.id} data-mjc="1">I live in {c.city}: apply →</Link>
          : <span key={c.id} className="co">{c.city}: no longer taking applications</span>)}
      </div>
    </div>
  );

  return (
    <>
      <MetaPixel content={{ name: "Driver, Lagos and Benin City", category: "Transport", id: JOBS[0].id }} />
      <section className="adhero">
        <div className="wrap">
          <span className="adbadge">Now hiring</span>
          <h1>Drivers in Lagos and Benin City</h1>
          <p className="adsub">10 positions: 5 in Lagos, 5 in Benin City</p>
          <div className="adtags">
            <span>📍 Lagos</span><span>📍 Benin City, Edo</span><span>Full-time</span><span>Company cars &amp; staff buses</span>
          </div>
          <p className="adpay">₦200,000 <small>/ month</small></p>
          {buttons("btn sun")}
        </div>
      </section>

      <div className="wrap detail">
        <div>
          <h2>About the job</h2>
          <p className="prose">
            MJC Recruitment is hiring 10 full-time drivers for a client company: 5 in Lagos and 5 in Benin City. You&apos;ll drive
            company cars and staff buses, taking staff and guests safely and on time to work, meetings and appointments.
          </p>
          <h2>What you&apos;ll do</h2>
          <ul>
            <li>Drive staff and company guests safely and on time</li>
            <li>Keep your vehicle clean and do simple daily checks (fuel, oil, water, tyres)</li>
            <li>Plan routes to avoid delays and keep simple trip and fuel records</li>
            <li>Report any fault or damage quickly</li>
          </ul>
          <h2>Who can apply</h2>
          <ul>
            <li>You have a valid Nigerian driver&apos;s licence</li>
            <li>You can drive both cars and buses and know your city&apos;s roads well</li>
            <li>You&apos;re punctual, polite and safety-conscious</li>
            <li>You live in or near Lagos or Benin City (no accommodation is provided)</li>
          </ul>
          <h2>How to apply</h2>
          <p className="prose">Tap your city and fill in your name, phone and email. That&apos;s your application. You can also send your CV on the next page if you have one. Shortlisted drivers will be contacted by MJC Recruitment for the next steps.</p>
          <p className="note">Never pay an employer or agent to get a job. Genuine employers don&apos;t charge for interviews, training or uniforms. <Link prefetch={false} href="/terms">Report a problem</Link>.</p>
        </div>
        <div>
          <div className="box">
            <dl>
              <dt>Salary</dt><dd>₦200,000/month</dd>
              <dt>Locations</dt><dd>Lagos (5) · Benin City (5)</dd>
              <dt>Job type</dt><dd>Full-time</dd>
              <dt>Vehicles</dt><dd>Company cars and staff buses</dd>
              <dt>Accommodation</dt><dd>Not provided</dd>
              {cities[0].job && <><dt>Closing date</dt><dd><strong>{closingDate(cities[0].job.expires_at)}</strong></dd></>}
            </dl>
            <div id="apply">{buttons("btn blue")}</div>
            <WhatsAppFollow />
          </div>
        </div>
      </div>
    </>
  );
}
