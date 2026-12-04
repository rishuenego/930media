import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { expectations, principles, processSteps } from "@/data/content";

export const metadata = {
  title: "Why Choose Us",
  description:
    "How NINE30 Media collaborates: a clear process, plain communication, and creative work tied to business goals.",
};

export default function WhyPage() {
  return (
    <>
      <PageHero
        kicker="04 — Why us"
        title={["Why brands", "stay for the", "next brief."]}
        lede="A clear process, a direct way of working, and creative choices that stay tied to the goal you named at the start."
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">The process</p>
            <h2>Four steps. No mystery between them.</h2>
          </div>
          <div className="process">
            {processSteps.map((step) => (
              <article key={step.n}>
                <span className="num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap principles">
          {principles.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">What you can expect</p>
            <h2>The practical version.</h2>
          </div>
          <ul className="expect-grid">
            {expectations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
