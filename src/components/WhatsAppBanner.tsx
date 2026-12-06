import { WHATSAPP_CHANNEL } from "@/components/WhatsAppFollow";

/** A slim "new jobs on WhatsApp" strip for the home page hero. */
export default function WhatsAppBanner() {
  if (!WHATSAPP_CHANNEL) return null;
  return (
    <a className="wa-banner" href={WHATSAPP_CHANNEL} target="_blank" rel="noopener">
      <span className="wa-dot" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" /></svg>
      </span>
      <span>Get new jobs on WhatsApp before anyone else</span>
      <strong>Follow →</strong>
    </a>
  );
}
