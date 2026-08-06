import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-section">
      <div className="wrap" style={{ textAlign: "center", padding: "80px 32px" }}>
        <span className="eyebrow dark">Error 404</span>
        <h1 className="page-title" style={{ margin: "16px 0 20px" }}>
          Nothing cut here.
        </h1>
        <p className="p-desc" style={{ margin: "0 auto 34px" }}>
          The page you were looking for doesn&apos;t exist — it may have been moved or the
          piece is no longer in the catalogue.
        </p>
        <div className="cta-row" style={{ justifyContent: "center" }}>
          <Link className="btn dark solid" href="/shop">
            Browse the Collection
          </Link>
          <Link className="btn dark" href="/">
            Back Home
          </Link>
        </div>
      </div>
    </section>
  );
}
