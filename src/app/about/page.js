import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { approach, founder, values } from "@/data/content";

export const metadata = {
  title: "About",
  description:
    "Meet Mamta Rajput and the creative approach behind NINE30 Media House — a studio for brands that want to be remembered.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="01 — About"
        title={["A media house", "built on looking", "closely."]}
        lede="NINE30 Media exists to make brands hard to scroll past. Strategy, design, photography, film, websites, and the marketing that carries the work to the right people."
      />

      <section className="section">
        <div className="wrap split">
          <p className="kicker">The story</p>
          <div className="prose">
            <p>
              The studio is led by Mamta Rajput, founder and creative director. Her path runs from
              formal education — a bachelor’s degree, a B.Ed., a master’s, and a diploma in
              photography — into hands-on work with brands, content, and campaigns.
            </p>
            <p>
              That mix is the point. Academic training, a photographer’s eye, and practical marketing
              projects, brought together so the visual work does a job for the business.
            </p>
            <p>
              NINE30 Media House is led by its founder. Specialists join a project when the work needs
              another craft, so the team fits the brief rather than the other way around.
            </p>
          </div>
        </div>
      </section>

      <section className="section mission">
        <div className="wrap">
          <p className="kicker">Mission</p>
          <h2>Make work people remember, and make it easy for the right client to get in touch.</h2>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Values</p>
            <h2>What the work is judged by.</h2>
          </div>
          <div className="values">
            {values.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="founder">
            <div>
              <p className="kicker">Founder</p>
              <h2>{founder.name}</h2>
              <p className="role">
                {founder.role}
                <br />
                {founder.org}
              </p>
            </div>
            <div className="prose">
              {founder.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Creative approach</p>
            <h2>Message, then medium, then what people do next.</h2>
          </div>
          <div className="approach">
            {approach.map((item, index) => (
              <article key={item.title}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
