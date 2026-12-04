import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import site, { phoneIsPlaceholder } from "@/data/site";

export const metadata = {
  title: "Contact",
  description:
    "Start a project with NINE30 Media. Send a brief, write to the studio, or continue the conversation on WhatsApp.",
};

export default function ContactPage() {
  const phoneReady = !phoneIsPlaceholder();

  return (
    <>
      <PageHero
        kicker="06 — Contact"
        title={["Let's build", "something", "great."]}
        lede="Share the business, the service you need, and a short brief. We reply personally."
      />

      <section className="section">
        <div className="wrap contact-layout">
          <div>
            <p className="kicker">Reach the studio</p>
            <ul className="detail-list">
              <li>
                <span>Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <span>Phone / WhatsApp</span>
                {phoneReady ? (
                  <a href={`https://wa.me/${site.phoneE164}`} target="_blank" rel="noreferrer">
                    {site.phoneDisplay}
                  </a>
                ) : (
                  <p className="fine">
                    Use the form. It opens WhatsApp once the studio number is added.
                  </p>
                )}
              </li>
              {site.location ? (
                <li>
                  <span>Studio</span>
                  <strong>{site.location}</strong>
                </li>
              ) : null}
            </ul>
            <div className="social-row">
              {site.socials.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <Suspense fallback={<p className="fine">Loading the form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
