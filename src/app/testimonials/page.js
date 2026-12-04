import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import testimonials, { testimonialsAreSamples } from "@/data/testimonials";

export const metadata = {
  title: "Testimonials",
  description:
    "Client notes on working with NINE30 Media. Names and outcomes are published where permission allows.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        kicker="05 — Clients"
        title={["Notes from", "the work."]}
        lede="Approved feedback, with names and outcomes where we have permission to share them."
      />

      <section className="section">
        <div className="wrap">
          {testimonialsAreSamples ? (
            <p className="fine" style={{ marginBottom: "2rem" }}>
              Sample notes, so the page has a shape. Publish only client feedback you have permission
              to share — including names, logos, and results.
            </p>
          ) : null}
          <div className="quote-grid">
            {testimonials.map((item) => (
              <blockquote className="pull" key={item.context}>
                “{item.quote}”
                <footer>
                  {item.name}
                  <span className="outcome">
                    {item.context}
                    <br />
                    {item.outcome}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
