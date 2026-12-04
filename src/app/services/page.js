import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import services from "@/data/services";

export const metadata = {
  title: "Services",
  description:
    "Social media, graphic design, video, websites, branding, photography, SEO, and paid ads from NINE30 Media.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="02 — Services"
        title={["Eight ways", "we help a brand", "get noticed."]}
        lede="Each service can stand alone. Most projects use more than one, so the film, the page, and the posts feel like the same brand."
      />

      <section className="section">
        <div className="wrap">
          <ol className="service-list">
            {services.map((item, index) => (
              <li key={item.slug} id={item.slug}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.detail}</p>
                </div>
                <Link className="enquire" href={`/contact?service=${encodeURIComponent(item.title)}`}>
                  Enquire →
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
