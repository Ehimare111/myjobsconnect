export const INDUSTRIES = [
  "Banking & Finance", "Technology", "Oil & Gas", "Healthcare", "Education", "Sales & Marketing",
  "Engineering & Construction", "Agriculture", "Hospitality", "Logistics", "NGO & Development",
  "Manufacturing", "Media & Creative", "Legal", "Admin & HR", "Telecoms", "Government", "Other",
];
export const CITIES = [
  "Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano", "Enugu", "Benin City", "Kaduna", "Uyo",
  "Warri", "Abeokuta", "Jos", "Ilorin", "Owerri", "Calabar", "Other in Nigeria", "Remote",
];
export const JOB_TYPES = ["Full-time", "Contract", "Part-time", "Internship"];
export const LEVELS = ["Entry level", "Graduate trainee", "Mid level", "Senior"];

export type Job = {
  id: string;
  employer_id: string;
  title: string;
  company: string;
  contact_email: string;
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
  return "Salary not stated";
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
