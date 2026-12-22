import type { Metadata } from "next";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/support";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Send the myjobsconnect team a message about jobs, posting a job, your account or anything else.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const tel = SUPPORT_PHONE.replace(/\s/g, "");
  return (
    <div className="wrap form">
      <h1>Contact us</h1>
      <p className="lead">Questions about a job, posting a job, your account or a suspicious listing? Send us a message and we&apos;ll get back to you.</p>
      <ContactForm />
      <p className="co" style={{ marginTop: 24 }}>
        You can also call or WhatsApp <a href={`tel:${tel}`}>{SUPPORT_PHONE}</a> or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </div>
  );
}
