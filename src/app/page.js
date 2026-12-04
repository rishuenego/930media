import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import site from "@/data/site";
import services from "@/data/services";
import projects, { workIsStandIn } from "@/data/work";
import testimonials, { testimonialsAreSamples } from "@/data/testimonials";
import { founder, processSteps } from "@/data/content";

export default function HomePage() {
  const featured = projects;

  return (
    <>
      <section className="hero">
        <div className="hero-stage">
          <div className="hero-copy">
            <p className="kicker">Creative ideas · Strategic thinking · Digital growth</p>
            <h1>
              We Make
              <br />
              Brands
              <br />
              <em>Impossible</em>
              <br />
              to Ignore.
            </h1>
            <p className="lede">
              Creative media, smart strategy and digital experiences that help your business move
              forward.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">
                Let's Build Something Great <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn-ghost" href="/work">
                See the work
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-photo"
              src="/work/wide-set.jpg"
              alt="A photographer framing a shot above a valley of cloud"
            />
          </div>
        </div>
        <div className="wrap hero-meta">
          <span>{site.house}</span>
          <span>Film · Design · Photo · Digital</span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {services.map((item) => (
                <span key={`${item.slug}-${copy}`}>
                  {item.title}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap story-grid">
          <figure className="story-photo">
            <img
              src="/work/social.jpg"
              alt="A fashion portrait made for a social campaign"
            />
          </figure>
          <div>
            <p className="kicker">The house</p>
            <h2>A digital storefront for work that should be seen.</h2>
            <div className="prose">
              <p>
                {site.name} is a creative media house. We plan, design, photograph, film, and build
                the pieces that help a business look clear and get enquiries — social content, brand
                films, websites, and the strategy that holds them together.
              </p>
              <p>
                A portrait, a product, a page, a film. They should feel like one brand, and they
                should make the next step obvious: get in touch.
              </p>
            </div>
            <Link className="text-link" href="/about">
              About the studio →
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="frame-row">
            <figure>
              <img src="/work/product-still.jpg" alt="A styled product still life for a brand shoot" />
              <figcaption>Product</figcaption>
            </figure>
            <figure>
              <img src="/work/retail-story.jpg" alt="A clothing store prepared for a campaign shoot" />
              <figcaption>Campaign</figcaption>
            </figure>
            <figure>
              <img src="/work/camera-still.jpg" alt="Cameras and lenses laid out before a shoot" />
              <figcaption>On set</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="services">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Services</p>
            <h2>What we make</h2>
            <Link className="text-link" href="/services">
              All services →
            </Link>
          </div>
          <div className="service-picks">
            {services.map((item, index) => (
              <Link key={item.slug} href={`/services#${item.slug}`}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" id="work">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Selected frames</p>
            <h2>The kind of work</h2>
            <Link className="text-link" href="/work">
              Open the gallery →
            </Link>
            {workIsStandIn ? (
              <p className="fine">
                These frames show the formats we work in. Client projects replace them once they are
                cleared to publish.
              </p>
            ) : null}
          </div>
          <div className="work-grid">
            {featured.map((project, index) => (
              <Link key={project.id} href={`/work#${project.id}`} className="work-card">
                <span className="work-media">
                  <img src={project.image} alt={project.alt} />
                </span>
                <span className="work-meta">
                  <span>
                    <small>{project.category}</small>
                    <strong>{project.title}</strong>
                  </span>
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bleed">
        <img
          src="/work/brand-film.jpg"
          alt="A film slate held up at the start of a shoot"
        />
        <div className="wrap bleed-copy">
          <p className="kicker">Film, photo, and the edit</p>
          <h2>From the first frame to the cut that gets published.</h2>
          <Link className="text-link" href="/services#video-production">
            Video production →
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap split-photo">
          <figure>
            <img src="/work/edit-bay.jpg" alt="A video editing timeline during a promotional cut" />
          </figure>
          <figure>
            <img src="/work/identity.jpg" alt="A brand system on screen, with colour and type" />
          </figure>
          <figure>
            <img src="/work/studio-portrait.jpg" alt="A camera and printed frames on a work table" />
          </figure>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">How it works</p>
            <h2>A short path from brief to published work.</h2>
            <Link className="text-link" href="/why-us">
              Why clients stay →
            </Link>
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
        <div className="wrap">
          <div className="founder founder-photo">
            <img
              src="/work/photographer.jpg"
              alt="A camera raised into the light during a shoot"
            />
            <div>
              <p className="kicker">The founder</p>
              <h2>{founder.name}</h2>
              <p className="role">
                {founder.role}
                <br />
                {founder.org}
              </p>
              <Link className="text-link" href="/about">
                Read the story →
              </Link>
              <blockquote className="pull">
                “Turning ideas into impactful visual experiences.”
                <footer>
                  {founder.name}, {founder.role}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Client notes</p>
            <h2>What the work feels like from the other side.</h2>
            <Link className="text-link" href="/testimonials">
              All notes →
            </Link>
            {testimonialsAreSamples ? (
              <p className="fine">
                Sample notes, so the page has a shape. Publish only client feedback you have permission
                to share.
              </p>
            ) : null}
          </div>
          <div className="quote-grid">
            {testimonials.slice(0, 2).map((item) => (
              <blockquote className="pull" key={item.context}>
                “{item.quote}”
                <footer>
                  {item.name}
                  <span className="outcome">{item.context}</span>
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
