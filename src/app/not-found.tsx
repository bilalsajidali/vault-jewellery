import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mast dark" style={{ minHeight: "72svh", borderBottom: "none" }}>
      <div className="wrap-wide mast-inner">
        <span className="stamp stamp-tick">Error 404</span>
        <h1 className="d2 raked">Nothing on this bench</h1>
        <p className="lede">
          The page you asked for is not here. The tray still is.
        </p>
        <div className="btn-row" style={{ marginTop: 12 }}>
          <Link className="btn btn-solid" href="/shop">
            See the tray
          </Link>
          <Link className="btn" href="/">
            Back to the front
          </Link>
        </div>
      </div>
    </section>
  );
}
