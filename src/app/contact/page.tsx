import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Custom sizing, a re-cut, a repair, or a question about a piece — reach the bench directly on WhatsApp, email, or Instagram.",
};

export default function ContactPage() {
  return (
    <>
      <section className="mast dark">
        <div className="wrap-wide mast-inner">
          <span className="stamp stamp-tick" data-enter>
            Talk to the bench
          </span>
          <h1 className="d2 raked" data-enter style={{ "--d": "90ms" } as React.CSSProperties}>
            Ask us anything
          </h1>
          <p className="lede" data-enter style={{ "--d": "180ms" } as React.CSSProperties}>
            Sizing, a cut we have not listed, a repair on something we did not make —
            all of it comes to the same two people. We answer within a day.
          </p>
        </div>
      </section>

      <section className="light block">
        <div className="wrap contact-grid">
          <div>
            <span className="stamp stamp-ink stamp-tick" style={{ marginBottom: 26 }}>
              Where to find us
            </span>

            <div className="detail-block">
              <span className="stamp stamp-ink">WhatsApp — fastest</span>
              <a
                className="val"
                href={waLink("Hi Vault — I have a question.")}
                target="_blank"
                rel="noreferrer"
              >
                {site.contact.whatsappDisplay}
              </a>
            </div>

            <div className="detail-block">
              <span className="stamp stamp-ink">Email</span>
              <a className="val" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </div>

            <div className="detail-block">
              <span className="stamp stamp-ink">Instagram</span>
              <a
                className="val"
                href={site.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                @{site.contact.instagram}
              </a>
            </div>

            <div className="detail-block">
              <span className="stamp stamp-ink">The bench</span>
              <span className="val">
                {site.contact.street}
                <br />
                {site.contact.city}
              </span>
            </div>

            <div className="detail-block">
              <span className="stamp stamp-ink">Open</span>
              <span className="val">{site.contact.hours}</span>
            </div>
          </div>

          <div>
            <span className="stamp stamp-ink stamp-tick" style={{ marginBottom: 26 }}>
              Or write it here
            </span>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
