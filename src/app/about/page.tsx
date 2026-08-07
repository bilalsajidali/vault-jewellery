import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { sizeRange } from "@/lib/products";

export const metadata: Metadata = {
  title: "The Bench",
  description:
    "Sajid and Majid have cut sterling silver at the same bench in Anarkali for thirty-one years. No casting, no plating, one size range.",
};

const holds = [
  {
    step: "Solid stock",
    title: "925 all the way through",
    copy: "Sterling from the surface to the core. Nothing here is plated over brass, so filing a scratch out never changes the colour.",
  },
  {
    step: "One catalogue",
    title: "No men's tray, no women's tray",
    copy: `Every cut runs size ${sizeRange[0]} to ${sizeRange[1]} at one price. A ring is chosen because of how it is cut, not who it was filed for.`,
  },
  {
    step: "By hand",
    title: "Facets cut against a pin",
    copy: "Angles are judged by eye and corrected by file. Two rings of the same cut are close, never identical, and the difference is visible under a lamp.",
  },
  {
    step: "To order",
    title: "Nothing sits in a drawer",
    copy: "Work starts when an order comes in. Five to seven days, then it goes out with the bench mark stamped inside the shank.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mast dark">
        <div className="wrap-wide mast-inner">
          <span className="stamp stamp-tick" data-enter>
            Sajid &amp; Majid, since 1995
          </span>
          <h1 className="d2 raked" data-enter style={{ "--d": "90ms" } as React.CSSProperties}>
            Thirty-one years
            <br />
            at one bench
          </h1>
          <p className="lede" data-enter style={{ "--d": "180ms" } as React.CSSProperties}>
            Casting would let us make ten times as many rings a week. We have never done
            it, and this page is the argument for why.
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="split">
          <div className="split-media" data-reveal="wipe">
            <Image
              src="/images/atelier-flame.jpg"
              alt="A torch flame playing over a ring on a soldering block at the bench"
              width={1800}
              height={1200}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <span className="plate">
              <span className="stamp">Annealing before the file goes on</span>
            </span>
          </div>

          <div className="split-copy">
            <span className="stamp stamp-tick" data-reveal="up">
              Why cut
            </span>
            <h2
              className="d3"
              data-reveal="up"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              A cast ring is a copy of a shape. A cut ring is the shape.
            </h2>
            <p
              className="prose"
              data-reveal="up"
              style={{ "--d": "120ms" } as React.CSSProperties}
            >
              Molten silver poured into a mould traps air. You cannot see it on day one,
              but it is why a cast band goes dull in the recesses and picks up a pit
              where it gets knocked. Drawn stock has none of that — it is dense the
              whole way through, which is why our bands are heavier than they look and
              why a scratch polishes out instead of opening up.
            </p>
            <p
              className="prose"
              data-reveal="up"
              style={{ "--d": "170ms" } as React.CSSProperties}
            >
              The cost is time. Nine hours a ring, most of it filing. That is the trade
              we made, and we are not looking to renegotiate it.
            </p>
          </div>
        </div>
      </section>

      <section className="light block">
        <div className="wrap-wide">
          <div className="head head-ink">
            <div className="head-title">
              <span className="stamp stamp-ink stamp-tick">What we hold to</span>
              <h2 className="d3" data-reveal="up">
                Four rules, kept since the first year
              </h2>
            </div>
          </div>

          <div className="notes">
            {holds.map((hold, i) => (
              <div
                className="note"
                key={hold.title}
                data-reveal="up"
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="note-step">{hold.step}</span>
                <h3>{hold.title}</h3>
                <p>{hold.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="split split-flip">
          <div className="split-media" data-reveal="wipe">
            <Image
              src="/images/atelier-bench.jpg"
              alt="The bench itself — hammers, files, a mandrel and drawers of stock"
              width={1800}
              height={1200}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>

          <div className="split-copy">
            <span className="stamp stamp-tick" data-reveal="up">
              Come and see
            </span>
            <h2
              className="d2 raked"
              data-reveal="up"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              The tray is
              <br />
              open
            </h2>
            <p
              className="prose"
              data-reveal="up"
              style={{ "--d": "120ms" } as React.CSSProperties}
            >
              Anything in the catalogue can be sized, re-cut, or made in a profile we
              have not listed. Bring a ring you already own and we will match the fit
              off it.
            </p>
            <div
              className="btn-row"
              data-reveal="up"
              style={{ "--d": "180ms" } as React.CSSProperties}
            >
              <Link className="btn btn-solid" href="/shop">
                See the tray
              </Link>
              <Link className="btn" href="/contact">
                Talk to the bench
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
