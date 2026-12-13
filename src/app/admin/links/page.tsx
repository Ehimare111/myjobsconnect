import { SITE_URL } from "@/lib/jobPosting";
import LinkTagger from "./LinkTagger";

export const metadata = { title: "Tracking links" };

export default function LinksPage() {
  return (
    <>
      <h1>Tracking links</h1>
      <p className="co">
        WhatsApp, Telegram and Instagram hide where a visitor came from, so those visits show up as &quot;direct&quot;.
        Before you post a link by hand, paste it here, pick where you&apos;re posting it, and post the tagged link instead.
        The share buttons on jobs and articles already tag their links.
      </p>
      <LinkTagger site={SITE_URL} />
      <section className="box" style={{ marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>Where to see the results</h2>
        <p><strong>Google Analytics:</strong> Reports → Acquisition → Traffic acquisition. Change the table&apos;s first column to <em>Session source / medium</em> (for example <em>whatsapp / status</em>), or to <em>Session campaign</em> to compare campaigns.</p>
        <p><strong>Vercel Web Analytics:</strong> the UTM Parameters panel only shows on the Pro plan with the Web Analytics Plus add-on. Without it, use Google Analytics.</p>
        <p className="co">Tags only count from the day a tagged link is first clicked. Old untagged links already out there will keep showing as direct.</p>
      </section>
    </>
  );
}
