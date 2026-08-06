import Link from "next/link";
import Logo from "./Logo";
import { site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <div className="facet-divider on-charcoal" aria-hidden="true" />
      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-col brand">
              <Logo />
              <p>{site.tagline}</p>
            </div>

            <div className="foot-col">
              <h4>Shop</h4>
              <Link href="/shop">All Rings</Link>
              <Link href="/shop?filter=new">New Arrivals</Link>
              <Link href="/shop?filter=bestsellers">Bestsellers</Link>
            </div>

            <div className="foot-col">
              <h4>Company</h4>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/size-guide">Size Guide</Link>
            </div>

            <div className="foot-col">
              <h4>Follow</h4>
              <a href={site.contact.instagramUrl} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a
                href={waLink("Hi Vault — I have a question.")}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a href={`mailto:${site.contact.email}`}>Email</a>
            </div>
          </div>

          <div className="foot-bottom">
            <span>
              © {new Date().getFullYear()} {site.legalName}
            </span>
            <span>925 Sterling — Lahore, Pakistan</span>
          </div>
        </div>
      </footer>
    </>
  );
}
