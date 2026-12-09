import { addDays, cleanPhone, cleanUrl, CITIES, NG_STATES, endOfLagosDay, JOB_TYPES, lagosDay, LEVELS, MAX_OPEN_DAYS } from "@/lib/jobs";

// Lowest monthly salary accepted, in naira.
export const MIN_SALARY = 10000;

// Validates the job form and returns the database fields, or an error message.
// allowLink: only admins may set an application link, so employer posts can't send applicants elsewhere.
// requireSalary: employers must give a salary; jobs posted from the admin section may leave it out.
export function parseJobForm(form: FormData, industries: string[], { allowLink = false, requireSalary = true } = {}): { error: string } | { fields: Record<string, unknown> } {
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const missing = [["title", "job title"], ["company", "company name"], ["contact_email", "contact email"], ["industry", "industry"], ["city", "location"], ["description", "job description"]]
    .filter(([k]) => !v(k)).map(([, l]) => l);
  if (missing.length) return { error: `Please add: ${missing.join(", ")}.` };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("contact_email"))) return { error: "Please enter a valid contact email." };
  const phone = v("contact_phone");
  if (phone && !cleanPhone(phone)) return { error: "Please enter a valid phone number, e.g. 0803 123 4567." };
  const link = allowLink ? v("apply_url") : "";
  if (link && !cleanUrl(link)) return { error: "Please enter a valid application link, e.g. https://company.com/careers/apply." };
  if (allowLink && v("link_required") && !link) return { error: "Please add the application link." };
  if (!industries.includes(v("industry")) || !CITIES.includes(v("city")) || !JOB_TYPES.includes(v("job_type")) || !LEVELS.includes(v("level")))
    return { error: "Please choose from the lists for industry, location, job type and experience." };
  if (v("postal_code") && !/^\d{6}$/.test(v("postal_code"))) return { error: "A Nigerian postal code has 6 digits, e.g. 100001." };
  if (v("state") && !NG_STATES.includes(v("state"))) return { error: "Please choose a state from the list." };
  if (v("title").length < 3) return { error: "Please write a longer job title." };
  if (v("description").length < 30) return { error: "Please write a longer job description (at least 30 characters)." };
  // Salary is required on employer jobs: at least the monthly "from" amount, in naira.
  const min = parseInt(v("salary_min").replace(/[^\d]/g, "")) || null;
  const max = parseInt(v("salary_max").replace(/[^\d]/g, "")) || null;
  if (!min && requireSalary) return { error: "Please add the monthly salary. Every job on MyJobsConnect must show its pay." };
  if ((min && min < MIN_SALARY) || (max && max < MIN_SALARY)) return { error: `Please enter the monthly salary in naira (at least ₦${MIN_SALARY.toLocaleString("en-NG")}), e.g. 200000.` };
  if (min && max && min > max) return { error: "The salary 'from' amount should be lower than 'to'." };
  const today = lagosDay();
  const closes = v("expires_on") || addDays(today, 30);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(closes) || Number.isNaN(Date.parse(closes))) return { error: "Please choose a valid closing date." };
  if (closes < today) return { error: "The closing date can't be in the past." };
  if (closes > addDays(today, MAX_OPEN_DAYS)) return { error: `The closing date can be at most ${MAX_OPEN_DAYS} days from today.` };
  return {
    fields: {
      title: v("title").slice(0, 90),
      company: v("company").slice(0, 70),
      contact_email: v("contact_email"),
      // Sent only when used, so posting still works before the phone column exists.
      ...(link || v("had_link") ? { apply_url: link ? cleanUrl(link) : null } : {}),
      ...(phone || v("had_phone") ? { contact_phone: phone ? cleanPhone(phone) : null } : {}),
      // Address details, sent only when used (they need migration 0011). Town and state are for "Other in Nigeria".
      ...(v("street_address") || v("town") || v("state") || v("had_address") ? {
        street_address: v("street_address").slice(0, 150) || null,
        town: v("city") === "Other in Nigeria" ? v("town").slice(0, 60) || null : null,
        state: v("city") === "Other in Nigeria" ? v("state") || null : null,
      } : {}),
      ...(v("postal_code") || v("had_postcode") ? { postal_code: v("city") === "Remote" ? null : v("postal_code") || null } : {}),
      industry: v("industry"),
      city: v("city"),
      job_type: v("job_type"),
      level: v("level"),
      salary_min: min,
      salary_max: max ?? min,
      description: v("description").slice(0, 5000),
      expires_at: endOfLagosDay(closes),
      requirements: v("requirements").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 15),
    },
  };
}
