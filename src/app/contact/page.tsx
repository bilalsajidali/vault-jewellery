import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Custom sizing, bulk orders, or questions about a piece — reach Vault by Sajid & Majid Goldsmith directly on WhatsApp, email, or Instagram.",
};

export default function ContactPage() {
  return (
    <section className="page-section">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <span className="eyebrow dark">Get in Touch</span>
          <h1>Contact Vault</h1>
          <p>
            For custom sizing, bulk orders, or questions about a piece — reach out
            directly and we&apos;ll get back within a day.
          </p>

          <div className="contact-block">
            <span className="eyebrow dark">Studio</span>
            <div className="val">{site.contact.city}</div>
          </div>

          <div className="contact-block">
            <span className="eyebrow dark">WhatsApp</span>
            <a
              className="val"
              href={waLink("Hi Vault — I have a question.")}
              target="_blank"
              rel="noreferrer"
            >
              {site.contact.whatsappDisplay}
            </a>
          </div>

          <div className="contact-block">
            <span className="eyebrow dark">Email</span>
            <a className="val" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
          </div>

          <div className="contact-block">
            <span className="eyebrow dark">Instagram</span>
            <a
              className="val"
              href={site.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              @{site.contact.instagram}
            </a>
          </div>

          <div className="contact-block">
            <span className="eyebrow dark">Hours</span>
            <div className="val">{site.contact.hours}</div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
