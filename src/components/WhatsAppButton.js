import site, { phoneIsPlaceholder } from "@/data/site";

export default function WhatsAppButton() {
  const ready = !phoneIsPlaceholder();
  const href = ready ? `https://wa.me/${site.phoneE164}` : "/contact";

  return (
    <a
      className="wa"
      href={href}
      aria-label={ready ? "Chat on WhatsApp" : "Contact NINE30 Media"}
      target={ready ? "_blank" : undefined}
      rel={ready ? "noreferrer" : undefined}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.05c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.41-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.35.24-.26.64-.38 1.02-.38.12 0 .23 0 .33.01.3.01.45.03.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.13-.28.27-.12.53.16.26.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.2 1.36.26.13.42.11.58-.07.16-.17.67-.78.85-1.05.18-.26.36-.22.6-.13.24.09 1.54.73 1.8.86.26.13.44.2.5.31.07.11.07.66-.17 1.34z"
        />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
