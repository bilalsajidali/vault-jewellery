"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site } from "@/lib/site";
import { useBag } from "@/lib/bag";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Nav() {
  const pathname = usePathname();
  const { count, open } = useBag();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the sheet whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock the page behind the open sheet.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Logo />

        <div className="nav-links">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(pathname, item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-right">
          <button type="button" className="bag-btn" onClick={open}>
            Bag
            <span className="bag-count" data-filled={count > 0}>
              {count}
            </span>
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-sheet"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sheet" id="nav-sheet">
          {site.nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(pathname, item.href)}
              style={{ "--d": `${i * 55}ms` } as React.CSSProperties}
            >
              {item.label}
              <span className="idx">{String(i + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
