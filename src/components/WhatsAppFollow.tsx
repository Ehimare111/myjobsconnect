/** Our WhatsApp Channel. Leave empty to hide every "Follow us on WhatsApp" button. */
export const WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029Vb7Zw2G6hENp97ZPyR3V";

const Icon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
  </svg>
);

/** A green "Follow us on WhatsApp" button, or a card with a line of text when `card` is set. */
export default function WhatsAppFollow({ card = false, text }: { card?: boolean; text?: string }) {
  if (!WHATSAPP_CHANNEL) return null;
  const btn = (
    <a className="btn wa" href={WHATSAPP_CHANNEL} target="_blank" rel="noopener">
      <Icon /> Follow us on WhatsApp
    </a>
  );
  if (!card) return btn;
  return (
    <div className="wa-card">
      <p>{text ?? "Get new jobs on WhatsApp the moment they're posted. Follow our channel, it's free."}</p>
      {btn}
    </div>
  );
}
