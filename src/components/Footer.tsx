import Link from "next/link";
import Logo from "./Logo";
import { site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap-wide">
        <div className="foot-grid">
          <div className="foot-col">
            <Logo />
            <p className="prose" style={{ marginTop: 16, fontSize: 14 }}>
              {site.tagline}
            </p>
            <span className="stamp" style={{ marginTop: 20 }}>
              {site.hallmark}
            </span>
          </div>

          <div className="foot-col">
            <h4>The tray</h4>
            <Link href="/shop">Everything</Link>
            <Link href="/shop?filter=new">Off the bench</Link>
            <Link href="/shop?filter=bestsellers">Most cut</Link>
            <Link href="/shop?filter=plain-band">Plain bands</Link>
          </div>

          <div className="foot-col">
            <h4>The bench</h4>
            <Link href="/about">How it's made</Link>
            <Link href="/size-guide">Sizing</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="foot-col">
            <h4>Find us</h4>
            <a href={site.contact.instagramUrl} target="_blank" rel="noreferrer">
              Instagram — @{site.contact.instagram}
            </a>
            <a
              href={waLink("Hi Vault — I have a question.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp — {site.contact.whatsappDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <span className="stamp" style={{ marginTop: 16 }}>
              {site.contact.street} · {site.contact.hours}
            </span>
          </div>
        </div>

        <div className="foot-bottom">
          <span className="stamp">
            © {new Date().getFullYear()} {site.legalName}
          </span>
          <span className="stamp">925 sterling · Cut in Lahore</span>
        </div>

        <div className="foot-mark" aria-hidden="true">
          {site.name}
        </div>
      </div>
    </footer>
  );
}
