"use client";
import { trackPixel } from "@/components/MetaPixel";
import { SUPPORT_PHONE } from "@/lib/support";

const MESSAGE = "Hello, I'm interested in the Cleaner job in Ibadan that I saw on myjobsconnect. I'd like to apply.";
export const WHATSAPP_APPLY = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(MESSAGE)}`;

/** Apply button that opens a WhatsApp chat with the team, recording a pixel Lead on the way. */
export default function WhatsAppApply({ className = "btn sun" }: { className?: string }) {
  return (
    <a className={className} href={WHATSAPP_APPLY} target="_blank" rel="noopener"
      onClick={() => trackPixel("Lead", { content_name: "Cleaner, Ibadan", content_category: "Job application" })}>
      Apply now
    </a>
  );
}
