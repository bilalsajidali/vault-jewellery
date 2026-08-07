import type { Metadata } from "next";
import Link from "next/link";
import { sizeRange } from "@/lib/products";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sizing",
  description:
    "US ring sizes with inner diameter and circumference in millimetres, and how to measure a finger with a strip of paper.",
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

const methods = [
  {
    step: "Method one",
    title: "Measure a ring you own",
    copy: "Lay it flat and measure straight across the inside, edge to edge. That number is the inner diameter column.",
  },
  {
    step: "Method two",
    title: "Wrap a strip of paper",
    copy: "Wrap it round the base of the finger, mark where it meets, then measure the marked length. That is the circumference column.",
  },
  {
    step: "Read it",
    title: "Take the nearer size",
    copy: "Between two rows, go up rather than down — a ring that spins is easier to live with than one that will not pass a knuckle.",
  },
  {
    step: "Wide bands",
    title: "Add a half size",
    copy: "Anything over 5 mm across sits tighter. On the Cross Cut or the Triple Row, take the larger of the two sizes you are between.",
  },
];

export default function SizeGuidePage() {
  return (
    <>
      <section className="mast dark">
        <div className="wrap-wide mast-inner">
          <span className="stamp stamp-tick" data-enter>
            Fit
          </span>
          <h1 className="d2 raked" data-enter style={{ "--d": "90ms" } as React.CSSProperties}>
            Finding your size
          </h1>
          <p className="lede" data-enter style={{ "--d": "180ms" } as React.CSSProperties}>
            Every cut runs {sizeRange[0]} to {sizeRange[1]} at one price. Two minutes
            with a strip of paper and you will know which row you are on.
          </p>
        </div>
      </section>

      <section className="light block">
        <div className="wrap">
          <div className="head head-ink">
            <div className="head-title">
              <span className="stamp stamp-ink stamp-tick">US sizes</span>
              <h2 className="d3">The chart</h2>
            </div>
            <span className="stamp stamp-ink">Millimetres</span>
          </div>

          <div className="table-wrap" data-reveal="up">
            <table>
              <thead>
                <tr>
                  <th scope="col">US size</th>
                  <th scope="col">Inner diameter</th>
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

          <div className="notes" style={{ marginTop: 56 }}>
            {methods.map((method, i) => (
              <div
                className="note"
                key={method.title}
                data-reveal="up"
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="note-step">{method.step}</span>
                <h3>{method.title}</h3>
                <p>{method.copy}</p>
              </div>
            ))}
          </div>

          <div className="btn-row" style={{ marginTop: 48 }}>
            <a
              className="btn btn-ink btn-solid"
              href={waLink("Hi Vault — I need help with ring sizing.")}
              target="_blank"
              rel="noreferrer"
            >
              Send us your measurement
            </a>
            <Link className="btn btn-ink" href="/shop">
              Back to the tray
            </Link>
          </div>

          <p className="prose prose-ink" style={{ marginTop: 26, fontSize: 13 }}>
            Sizes outside {sizeRange[0]}–{sizeRange[1]} are cut to order at no extra
            charge — message {site.contact.whatsappDisplay} with the measurement and we
            will confirm before starting.
          </p>
        </div>
      </section>
    </>
  );
}
