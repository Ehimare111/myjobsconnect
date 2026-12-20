import { CAREER_GUIDES } from "@/lib/guides/careers";
import { PLACE_GUIDES } from "@/lib/guides/places";

/**
 * Long-form written guides shown under the job list on each landing page, so every indexed page
 * carries real, useful reading and not just a list of jobs.
 * Text may contain "[label](/path)" links and "{year}".
 */
export type GuideSection = { h: string; p: string[]; list?: string[]; after?: string[] };
export type LandingGuide = { sections: GuideSection[]; faqs?: { q: string; a: string }[] };

export const LANDING_GUIDES: Record<string, LandingGuide> = { ...PLACE_GUIDES, ...CAREER_GUIDES };
