import Link from "next/link";
import site, { phoneIsPlaceholder } from "@/data/site";

export default function CtaBand() {
  const ready = !phoneIsPlaceholder();
  const href = ready ? `https://wa.me/${site.phoneE164}` : "/contact";

  return (
    <section className="cta-band">
      <div className="wrap">
        <p className="kicker">Start a project</p>
        <h2>Let's build something great.</h2>
        <p className="lede">
          Tell us about the brand, the timing, and the work you have in mind.
        </p>
        <div className="hero-actions">
          <Link className="btn" href="/contact">
            Let's Talk <span aria-hidden="true">→</span>
          </Link>
          <a
            className="btn btn-ghost"
            href={href}
            target={ready ? "_blank" : undefined}
            rel={ready ? "noreferrer" : undefined}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
