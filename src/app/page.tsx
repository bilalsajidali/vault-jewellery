import Image from "next/image";
import Link from "next/link";
import Scene from "@/components/Scene";
import Ticker from "@/components/Ticker";
import Tray from "@/components/Tray";
import { products, sizeRange } from "@/lib/products";
import { site } from "@/lib/site";

/**
 * A real sequence — a blank becomes a ring in this order and no other, which
 * is the only reason these are numbered.
 */
const bench = [
  {
    step: "Step one",
    title: "Draw",
    copy: "A sterling billet is drawn down to the gauge the piece needs. Nothing is poured into a mould, so there is no porosity to hide.",
  },
  {
    step: "Step two",
    title: "Cut",
    copy: "The profile is filed and the facets are cut by eye against a bench pin. This is where a ring stops being stock and starts being a piece.",
  },
  {
    step: "Step three",
    title: "Set",
    copy: "Stones are seated and the claws raised, then filed back until nothing catches when you run a cloth over the crown.",
  },
  {
    step: "Step four",
    title: "Stamp",
    copy: "925 goes inside the shank with the bench mark. If it does not carry the stamp, it did not leave this bench.",
  },
];

const hallmarks = [
  "925 sterling",
  "Cut, not cast",
  `Sizes ${sizeRange[0]} to ${sizeRange[1]}`,
  "One range, every hand",
  "Made in Lahore",
  "No plating, no fill",
  "5 to 7 days on the bench",
  "Stamped inside the shank",
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <Scene className="hero">
        <div className="hero-copy">
          <span className="stamp stamp-tick" data-enter>
            925 sterling · Lahore
          </span>

          <h1 className="d1 lines hero-title">
            <span className="line" style={{ "--d": "120ms" } as React.CSSProperties}>
              <span className="raked">Cut,</span>
            </span>
            <span className="line" style={{ "--d": "210ms" } as React.CSSProperties}>
              <span>
                <em>not</em>
              </span>
            </span>
            <span className="line" style={{ "--d": "300ms" } as React.CSSProperties}>
              <span className="raked">cast.</span>
            </span>
          </h1>

          <p className="lede" data-enter style={{ "--d": "480ms" } as React.CSSProperties}>
            Every band here was filed out of solid sterling on a bench in Lahore. You
            can feel the difference in the weight, and see it in the way the facets
            break the light.
          </p>

          <div
            className="btn-row"
            data-enter
            style={{ "--d": "580ms" } as React.CSSProperties}
          >
            <Link className="btn btn-solid" href="/shop">
              See the tray
            </Link>
            <Link className="btn" href="/about">
              Inside the bench
            </Link>
          </div>
        </div>

        <div className="hero-img">
          <Image
            src="/images/hero-hand.jpg"
            alt="A hand wearing a wide faceted sterling silver band, lit from one side"
            width={2000}
            height={1333}
            sizes="(max-width: 900px) 100vw, 48vw"
            priority
          />
          <span className="hero-tag">
            <span className="stamp stamp-straw">{site.hallmark}</span>
          </span>
        </div>

        <div className="hero-foot">
          <div className="hero-facts">
            <span className="stamp">{products.length} cuts</span>
            <span className="stamp">
              Sizes {sizeRange[0]}–{sizeRange[1]}
            </span>
            <span className="stamp">Cut to order</span>
          </div>
          <span className="hero-scroll">
            <span className="bar" aria-hidden="true" />
            <span className="stamp">Scroll — the tray comes under the lamp</span>
          </span>
        </div>
      </Scene>

      <Ticker items={hallmarks} />

      {/* ---------- The tray: the catalogue passing under the lamp ---------- */}
      <Tray products={products} />

      {/* ---------- The bench ---------- */}
      <section className="light">
        <div className="split split-flip">
          <div className="split-media" data-reveal="wipe">
            <Image
              src="/images/atelier-hands.jpg"
              alt="A goldsmith holding a ring against a bench pin, working the shoulders"
              width={1800}
              height={1200}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <span className="plate">
              <span className="stamp">Bench 4 · Anarkali</span>
            </span>
          </div>

          <div className="split-copy">
            <span className="stamp stamp-ink stamp-tick" data-reveal="up">
              The bench
            </span>
            <h2
              className="d2 raked raked-ink"
              data-reveal="up"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              Two brothers,
              <br />
              one bench,
              <br />
              no shortcuts
            </h2>
            <p
              className="prose prose-ink"
              data-reveal="up"
              style={{ "--d": "140ms" } as React.CSSProperties}
            >
              Sajid and Majid have worked the same bench in Anarkali for thirty-one
              years. Casting would let them make ten times as many rings a week. They
              have never done it, because a cast band is a copy of a shape and a cut
              band is the shape itself — and after a year on a hand, you can tell which
              is which.
            </p>
            <div data-reveal="up" style={{ "--d": "200ms" } as React.CSSProperties}>
              <Link className="tlink" href="/about">
                Read how a ring is made
              </Link>
            </div>
          </div>
        </div>

        <div className="wrap-wide block">
          <div className="head head-ink">
            <div className="head-title">
              <span className="stamp stamp-ink stamp-tick">Blank to band</span>
              <h2 className="d3" data-reveal="up">
                Four things happen, in this order
              </h2>
            </div>
            <span className="stamp stamp-ink">Roughly nine hours a ring</span>
          </div>

          <div className="notes">
            {bench.map((note, i) => (
              <div
                className="note"
                key={note.title}
                data-reveal="up"
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="note-step">{note.step}</span>
                <h3>{note.title}</h3>
                <p>{note.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- The standard ---------- */}
      <section className="quote">
        <div className="wrap">
          <span className="stamp stamp-tick" style={{ justifyContent: "center" }}>
            The standard
          </span>
          <blockquote data-reveal="up">
            If it will not take a file, it will not take a name.
          </blockquote>
          <cite className="stamp" data-reveal="up">
            Sajid — on why nothing leaves unstamped
          </cite>
        </div>
      </section>

      {/* ---------- One range ---------- */}
      <section className="dark">
        <div className="split">
          <div className="split-media" data-reveal="wipe">
            <Image
              src="/images/worn-stack.jpg"
              alt="Two hands wearing stacked sterling silver rings and a beaded bracelet"
              width={1600}
              height={2400}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>

          <div className="split-copy">
            <span className="stamp stamp-tick" data-reveal="up">
              Sizing
            </span>
            <h2
              className="d2 raked"
              data-reveal="up"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              One range,
              <br />
              every hand
            </h2>
            <p
              className="prose"
              data-reveal="up"
              style={{ "--d": "140ms" } as React.CSSProperties}
            >
              There is no men's tray and no women's tray. Every cut is made from size{" "}
              {sizeRange[0]} to size {sizeRange[1]}, priced the same at both ends. Pick
              the ring first and the size second — that order round is the whole point.
            </p>
            <div
              className="btn-row"
              data-reveal="up"
              style={{ "--d": "200ms" } as React.CSSProperties}
            >
              <Link className="btn btn-solid" href="/shop">
                Open the catalogue
              </Link>
              <Link className="btn" href="/size-guide">
                Find your size
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
