import { League_Spartan, Manrope } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import site, { phoneIsPlaceholder } from "@/data/site";
import services from "@/data/services";
import "./globals.css";

const display = League_Spartan({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NINE30 Media — Creative media, strategy and digital growth",
    template: "%s — NINE30 Media",
  },
  description: site.description,
  openGraph: {
    title: "NINE30 Media",
    description: site.description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/logo.png", alt: "NINE30 Media" }],
  },
};

export const viewport = {
  themeColor: "#f4f0e8",
  width: "device-width",
  initialScale: 1,
};

function jsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: site.house,
    description: site.description,
    url: site.url,
    email: site.email,
    image: `${site.url}/logo.png`,
    founder: {
      "@type": "Person",
      name: "Mamta Rajput",
      jobTitle: "Founder & Creative Director",
    },
    knowsAbout: services.map((item) => item.title),
  };

  if (!phoneIsPlaceholder()) data.telephone = site.phoneDisplay;

  const profiles = site.socials
    .filter((item) => {
      try {
        return new URL(item.href).pathname.replaceAll("/", "").length > 0;
      } catch {
        return false;
      }
    })
    .map((item) => item.href);

  if (profiles.length) data.sameAs = profiles;
  return data;
}

export default function RootLayout({ children }) {
  const analytics = /^G-[A-Z0-9]+$/.test(site.analyticsId || "");

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
        />
        {analytics ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.analyticsId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
