"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories } from "@/data/work";

export default function WorkGrid({ projects }) {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((item) => item.category === filter)),
    [filter, projects]
  );

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const found = projects.find((item) => item.id === id);
    if (found) setActive(found);
  }, [projects]);

  useEffect(() => {
    if (!active) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  function step(direction) {
    if (!active) return;
    const index = visible.findIndex((item) => item.id === active.id);
    const next = visible[(index + direction + visible.length) % visible.length];
    setActive(next);
  }

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {visible.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="work-card"
            onClick={() => setActive(project)}
          >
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
          </button>
        ))}
      </div>
      {active ? (
        <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="project-title">
          <button
            className="dialog-backdrop"
            type="button"
            aria-label="Close project"
            onClick={() => setActive(null)}
          />
          <div className="dialog-panel">
            <img src={active.image} alt="" />
            <div className="dialog-copy">
              <p className="kicker">{active.category}</p>
              <h2 id="project-title">{active.title}</h2>
              <p>{active.summary}</p>
              <div className="dialog-actions">
                <Link className="btn" href={`/contact?service=${encodeURIComponent(active.category)}`}>
                  Enquire <span aria-hidden="true">→</span>
                </Link>
                <button type="button" className="text-btn" onClick={() => step(-1)}>
                  Previous
                </button>
                <button type="button" className="text-btn" onClick={() => step(1)}>
                  Next
                </button>
                <button ref={closeRef} type="button" className="text-btn" onClick={() => setActive(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
