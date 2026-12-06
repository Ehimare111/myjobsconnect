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

// General NIPOST postal codes for each city's main district (Google asks for a postal code).
const POSTCODES: Record<string, string> = {
  Lagos: "100001", Abuja: "900001", "Port Harcourt": "500001", Ibadan: "200001", Kano: "700001", Enugu: "400001",
  "Benin City": "300001", Kaduna: "800001", Uyo: "520001", Abeokuta: "110001", Jos: "930001",
  Ilorin: "240001", Owerri: "460001", Calabar: "540001",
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
    const locality = known ? job.city : job.town;
    const region = known ? STATES[job.city] : job.state;
    data.jobLocation = {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        ...(job.street_address ? { streetAddress: job.street_address } : {}),
        ...(locality ? { addressLocality: locality } : {}),
        ...(region ? { addressRegion: region } : {}),
        ...(POSTCODES[job.city] ? { postalCode: POSTCODES[job.city] } : {}),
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
