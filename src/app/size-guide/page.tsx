import type { Metadata } from "next";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Size Guide",
  description:
    "US ring sizes with inner diameter and circumference in millimetres. One size range at Vault — the same for every hand.",
};

const sizes = [
  { us: 5, mm: 15.7, circ: 49.3 },
  { us: 6, mm: 16.5, circ: 51.9 },
  { us: 7, mm: 17.3, circ: 54.4 },
  { us: 8, mm: 18.1, circ: 57.0 },
  { us: 9, mm: 19.0, circ: 59.5 },
  { us: 10, mm: 19.8, circ: 62.1 },
  { us: 11, mm: 20.6, circ: 64.6 },
  { us: 12, mm: 21.4, circ: 67.2 },
];

export default function SizeGuidePage() {
  return (
    <section className="page-section">
      <div className="wrap">
        <span className="eyebrow dark">Fit</span>
        <h1 className="page-title" style={{ marginTop: 14 }}>
          Size Guide
        </h1>
        <p className="p-desc" style={{ marginTop: 20 }}>
          One size range, sized the same for every hand. Measure the inside diameter of a
          ring that already fits, or wrap a strip of paper around your finger and measure
          its length against the circumference column.
        </p>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">US Size</th>
                <th scope="col">Inner Diameter</th>
                <th scope="col">Circumference</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((s) => (
                <tr key={s.us}>
                  <td>{s.us}</td>
                  <td>{s.mm.toFixed(1)} mm</td>
                  <td>{s.circ.toFixed(1)} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="p-desc" style={{ marginTop: 34 }}>
          Wide bands sit tighter than thin ones — if you are between sizes on a Cross Cut
          or Triple Row, take the larger. Not sure? Send us your measurement and we will
          confirm before cutting.
        </p>

        <div className="cta-row">
          <a
            className="btn dark solid"
            href={waLink("Hi Vault — I need help with ring sizing.")}
            target="_blank"
            rel="noreferrer"
          >
            Ask on WhatsApp
          </a>
          <Link className="btn dark" href="/shop">
            Back to Shop
          </Link>
        </div>

        <p className="form-note" style={{ marginTop: 30 }}>
          Custom sizes outside this range can be made to order — message{" "}
          {site.contact.whatsappDisplay}.
        </p>
      </div>
    </section>
  );
}
