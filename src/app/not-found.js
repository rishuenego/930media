import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-hero" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <p className="kicker">404</p>
        <h1>
          This page
          <br />
          is not in
          <br />
          the frame.
        </h1>
        <div className="hero-actions">
          <Link className="btn" href="/">
            Back to home
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
