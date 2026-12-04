import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import projects, { workIsStandIn } from "@/data/work";

export const metadata = {
  title: "Our Work",
  description:
    "Film, design, branding, photography, websites, and campaigns — the kind of work NINE30 Media makes.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="03 — Our work"
        title={["Work with a", "point of view."]}
        lede="Film, design, branding, photography, websites, and campaigns. Filter by craft, then open a frame to read what it is for."
      />

      <section className="section">
        <div className="wrap">
          {workIsStandIn ? (
            <p className="fine" style={{ marginBottom: "1.4rem" }}>
              These frames show the formats we work in. Client projects are published here once they
              are cleared to share.
            </p>
          ) : null}
          <WorkGrid projects={projects} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
