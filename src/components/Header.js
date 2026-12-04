"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import site, { nav } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1100) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const headerClass = ["header", scrolled ? "scrolled" : "", open ? "open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="wrap header-bar">
          <Link href="/" className="brand" aria-label="NINE30 Media, home">
            <img
              src={open ? "/logo-light.png" : "/logo.png"}
              alt=""
              width={657}
              height={227}
            />
          </Link>
          <nav className="nav-desk" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="btn btn-small"
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
            >
              Let's Talk
            </Link>
          </nav>
          <button
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      {open ? (
        <div className="menu" id="site-menu">
          <nav className="menu-links" aria-label="Mobile">
            <Link className="menu-link" href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            {nav.map((item) => (
              <Link
                key={item.href}
                className="menu-link"
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="menu-foot">
            <Link className="btn" href="/contact">
              Let's Talk
            </Link>
            <p>{site.tagline}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
