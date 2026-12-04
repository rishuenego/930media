import Link from "next/link";
import site, { nav, phoneIsPlaceholder } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/" className="brand" aria-label="NINE30 Media, home">
            <img src="/logo.png" alt="" width={657} height={227} />
          </Link>
          <p className="footer-tag">{site.tagline}</p>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Studio</h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.phoneDisplay && !phoneIsPlaceholder() ? (
              <li>
                <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
              </li>
            ) : null}
            {site.location ? <li>{site.location}</li> : null}
          </ul>
        </div>
        <div>
          <h2>Social</h2>
          <ul>
            {site.socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>
          © {year} {site.name}
        </span>
        <span>{site.house}</span>
      </div>
    </footer>
  );
}
