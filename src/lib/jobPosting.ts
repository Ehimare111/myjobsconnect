import type { Job } from "@/lib/jobs";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://myjobsconnect.co").replace(/\/$/, "");

const EMPLOYMENT: Record<string, string> = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACTOR",
  Internship: "INTERN",
};

const STATES: Record<string, string> = {
  Lagos: "Lagos", Abuja: "FCT", "Port Harcourt": "Rivers", Ibadan: "Oyo", Kano: "Kano", Enugu: "Enugu",
  "Benin City": "Edo", Kaduna: "Kaduna", Uyo: "Akwa Ibom", Warri: "Delta", Abeokuta: "Ogun", Jos: "Plateau",
  Ilorin: "Kwara", Owerri: "Imo", Calabar: "Cross River",
};

/** schema.org JobPosting for Google for Jobs (https://developers.google.com/search/docs/appearance/structured-data/job-posting). */
export function jobPostingJsonLd(job: Job) {
  const description = [
    `<p>${escapeHtml(job.description).replace(/\n+/g, "</p><p>")}</p>`,
    job.requirements.length ? `<p><strong>Requirements</strong></p><ul>${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>` : "",
  ].join("");

  const data: Record<string, unknown> = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description,
    datePosted: job.created_at,
    validThrough: job.expires_at,
    employmentType: EMPLOYMENT[job.job_type] ?? "OTHER",
    hiringOrganization: { "@type": "Organization", name: job.company },
    identifier: { "@type": "PropertyValue", name: "myjobsconnect", value: job.id },
    directApply: !job.apply_url,
    industry: job.industry,
    url: `${SITE_URL}/jobs/${job.id}`,
  };

  if (job.city === "Remote") {
    data.jobLocationType = "TELECOMMUTE";
    data.applicantLocationRequirements = { "@type": "Country", name: "Nigeria" };
  } else {
    const known = job.city !== "Other in Nigeria";
    data.jobLocation = {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        ...(known ? { addressLocality: job.city } : {}),
        ...(STATES[job.city] ? { addressRegion: STATES[job.city] } : {}),
        addressCountry: "NG",
      },
    };
  }

  const { salary_min: min, salary_max: max } = job;
  if (min || max) {
    data.baseSalary = {
      "@type": "MonetaryAmount",
      currency: "NGN",
      value: {
        "@type": "QuantitativeValue",
        ...(min && max && min !== max ? { minValue: min, maxValue: max } : { value: min || max }),
        unitText: "MONTH",
      },
    };
  }
  // Escape "<" so the JSON can't close the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
