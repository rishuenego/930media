/**
 * Studio details. Replace the placeholder contact fields before the site is shared.
 * phoneE164: country code + number, digits only. Example: 9198XXXXXXXX
 */
const site = {
  name: "NINE30 Media",
  house: "NINE30 Media House",
  tagline: "Creative ideas. Strategic thinking. Digital growth.",
  description:
    "NINE30 Media is a creative media house for brand films, design, photography, social content, websites, and digital marketing.",
  url: "https://nine30media.com",
  email: "hello@nine30media.com",
  phoneDisplay: "+91 90000 00000",
  phoneE164: "919000000000",
  location: "",
  /** GA4 measurement ID, e.g. G-XXXXXXXX. Leave blank until launch. */
  analyticsId: "",
  /** Optional form endpoint (Formspree or similar). Leave blank to send enquiries through WhatsApp or email. */
  formEndpoint: "",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Facebook", href: "https://facebook.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
  ],
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/why-us", label: "Why Us" },
  { href: "/testimonials", label: "Clients" },
];

export function phoneIsPlaceholder() {
  return !site.phoneE164 || /0{5,}/.test(site.phoneE164);
}

export default site;
