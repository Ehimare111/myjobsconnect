export const INDUSTRIES = [
  "Banking & Finance", "Technology", "Oil & Gas", "Healthcare", "Education", "Sales & Marketing",
  "Engineering & Construction", "Agriculture", "Hospitality", "Logistics", "NGO & Development",
  "Manufacturing", "Media & Creative", "Legal", "Admin & HR", "Telecoms", "Government", "Other",
];
export const CITIES = [
  "Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano", "Enugu", "Benin City", "Kaduna", "Uyo",
  "Warri", "Abeokuta", "Jos", "Ilorin", "Owerri", "Calabar", "Other in Nigeria", "Remote",
];
export const NG_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
  "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
  "Sokoto", "Taraba", "Yobe", "Zamfara",
];
export const JOB_TYPES = ["Full-time", "Contract", "Part-time", "Internship"];
export const LEVELS = ["Entry level", "Graduate trainee", "Mid level", "Senior"];

/** Tidies a phone number, or returns null if it doesn't look like one. */
export function cleanPhone(raw: string): string | null {
  const s = raw.trim().replace(/\s+/g, " ");
  const digits = s.replace(/\D/g, "");
  return /^\+?[0-9 ()-]{7,20}$/.test(s) && digits.length >= 7 && digits.length <= 15 ? s : null;
}

/** Returns a clean http(s) link, or null. */
export function cleanUrl(raw: string): string | null {
  const s = raw.trim();
  if (!s || s.length > 500) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".") ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Number in international form for wa.me links (Nigerian 0-prefixed numbers become 234…). */
export function whatsappNumber(phone: string): string {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") && d.length === 11 ? `234${d.slice(1)}` : d;
}

export type Job = {
  id: string;
  employer_id: string;
  title: string;
  company: string;
  contact_email: string;
  contact_phone?: string | null;
  apply_url?: string | null;
  street_address?: string | null;
  town?: string | null;
  state?: string | null;
  industry: string;
  city: string;
  job_type: string;
  level: string;
  salary_min: number | null;
  salary_max: number | null;
  description: string;
  requirements: string[];
  status: "live" | "closed" | "hidden";
  created_at: string;
  expires_at: string;
};

const naira = (n: number) =>
  n >= 1_000_000 ? `₦${+(n / 1_000_000).toFixed(1)}m` : `₦${Math.round(n / 1000)}k`;

export function pay(j: Pick<Job, "salary_min" | "salary_max">) {
  const { salary_min: a, salary_max: b } = j;
  if (a && b && a !== b) return `${naira(a)} to ${naira(b)}`;
  if (a || b) return naira((a || b)!);
  return "Unspecified";
}

export function daysAgo(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  return d <= 0 ? "Today" : d === 1 ? "Yesterday" : `${d} days ago`;
}

export const isNew = (iso: string) => Date.now() - new Date(iso).getTime() < 2 * 86_400_000;

const COLORS = ["#0f4c9c", "#d9432b", "#2b59c3", "#8a3ffc", "#b35c00", "#007a87", "#a3195b", "#3b6e00"];
export function avatar(company: string) {
  let h = 0;
  for (const c of company) h = (h * 31 + c.charCodeAt(0)) | 0;
  const initials = company.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return { color: COLORS[Math.abs(h) % COLORS.length], initials: initials || "•" };
}

// Closing dates are whole days in Nigerian time (WAT, UTC+1). A job closes at the end of its closing day.
export const MAX_OPEN_DAYS = 90;
export function lagosDay(d: Date | string = new Date()) {
  return new Date(d).toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" }); // YYYY-MM-DD
}
export function addDays(day: string, n: number) {
  const t = new Date(`${day}T12:00:00Z`);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}
export const endOfLagosDay = (day: string) => new Date(`${day}T23:59:59+01:00`).toISOString();
// Closing dates are shown as DD/MM/YY, e.g. 03/01/27.
export function closingDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { timeZone: "Africa/Lagos", day: "2-digit", month: "2-digit", year: "2-digit" });
}

/** A short write-up of a job for sharing on WhatsApp, Telegram and other social apps. */
export function shareSummary(j: Job): { long: string; short: string } {
  const firstBit = (s: string, max: number) => {
    const t = s.replace(/\s+/g, " ").trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
    return end > max * 0.5 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
  };
  const closes = new Date(j.expires_at).toLocaleDateString("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", year: "numeric" });
  const salary = pay(j);
  const reqs = j.requirements.slice(0, 3).map((r) => `• ${firstBit(r, 90)}`);
  const long = [
    `JOB VACANCY: ${j.title} at ${j.company}`,
    "",
    `Location: ${j.city} · ${j.job_type} · ${j.level}`,
    `Salary: ${salary}`,
    `Closing date: ${closes}`,
    "",
    firstBit(j.description, 260),
    ...(reqs.length ? ["", "Requirements:", ...reqs] : []),
    "",
    "Apply here:",
  ].join("\n");
  const short = `${j.title} at ${j.company} (${j.city})${salary !== "Unspecified" ? `, ${salary}` : ""}. Closes ${closes}. Apply here:`;
  return { long, short };
}

/** The job's place for display: the listed city, or the town and state for "Other in Nigeria". */
export function place(j: Pick<Job, "city" | "town" | "state">) {
  if (j.city === "Other in Nigeria" && j.town) return j.state ? `${j.town}, ${j.state}` : j.town;
  return j.city;
}
