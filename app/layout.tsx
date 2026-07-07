import type { Metadata } from "next";
import { Inter, Playfair_Display, Space_Grotesk } from "next/font/google";
import { ScrollFX } from "@/components/ScrollFX";
import { ChapterNav } from "@/components/ChapterNav";
import { withBase } from "@/lib/base-path";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space",
  display: "swap",
});

const SITE_ORIGIN = "https://anupambaruah2025.github.io";
const SITE_URL = `${SITE_ORIGIN}${withBase("")}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default:
      "Guru Siyag Siddha Yoga — Meditation, Shaktipat & Kundalini Awakening",
    template: "%s · Guru Siyag Siddha Yoga",
  },
  description:
    "Guru Siyag's Siddha Yoga is a simple, natural meditation and mantra practice. Through Shaktipat the Kundalini is awakened, healing the seeker of disease, addiction and stress. Always free of charge.",
  keywords: [
    "Guru Siyag Siddha Yoga",
    "GSSY",
    "Shaktipat",
    "Kundalini awakening",
    "meditation",
    "Sanjeevani mantra",
    "spiritual healing",
    "Gurudev Siyag",
    "free online initiation",
  ],
  authors: [{ name: "Guru Siyag Siddha Yoga" }],
  alternates: { canonical: withBase("/") },
  openGraph: {
    title: "Guru Siyag Siddha Yoga — Awaken the Divine Energy Within",
    description:
      "A simple meditation and mantra practice that awakens the Kundalini and frees the seeker from disease, addiction and stress. Always free.",
    url: SITE_URL,
    siteName: "Guru Siyag Siddha Yoga",
    type: "website",
    locale: "en",
    images: [
      {
        url: withBase("/images/kundalini-landscape.jpg"),
        width: 1536,
        height: 1024,
        alt: "Kundalini Landscape — Gurudev Shri Ramlal Ji Siyag, the Divine Initiator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guru Siyag Siddha Yoga",
    description:
      "Awaken the Kundalini through Shaktipat. Healing, freedom and spiritual evolution — free for all.",
    images: [withBase("/images/kundalini-landscape.jpg")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Guru Siyag Siddha Yoga",
      url: SITE_URL,
      logo: `${SITE_URL}/images/kundalini-landscape.jpg`,
      founder: { "@type": "Person", name: "Gurudev Shri Ramlal Ji Siyag" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jodhpur",
        addressRegion: "Rajasthan",
        postalCode: "342001",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.youtube.com/@GuruSiyagVideos",
        "https://www.facebook.com/gurusiyag.org/",
        "https://gurusiyag.org",
        "https://the-comforter.org",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Guru Siyag Siddha Yoga",
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: "en",
    },
    {
      "@type": "Event",
      name: "World Meditation Day — Bangkok Gathering",
      startDate: "2026-06-21",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: "Bangkok, Thailand",
        address: { "@type": "PostalAddress", addressCountry: "TH" },
      },
      organizer: { "@id": `${SITE_URL}/#org` },
      image: `${SITE_URL}/images/events/bangkok/16.jpg`,
      description:
        "Seekers gathered in Bangkok to meditate and practise Guru Siyag Siddha Yoga together on World Meditation Day.",
      isAccessibleForFree: true,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable}`}
    >
      <body
        style={
          {
            "--bg-image": `url(${withBase("/images/peacock-bg.jpg")})`,
          } as React.CSSProperties
        }
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div id="fx-progress" aria-hidden="true" />
        <ScrollFX />
        <ChapterNav />
        {children}
        {/* Fixed chapter counter */}
        <div className="pointer-events-none fixed bottom-5 left-5 z-40 hidden select-none items-end gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs tracking-widest text-foreground/70 backdrop-blur md:flex" style={{ fontFamily: "var(--font-label)" }}>
          <span id="fx-index" className="text-gold">01</span>
          <span className="text-foreground/40">/</span>
          <span id="fx-total">09</span>
          <span id="fx-label" className="ml-2 uppercase text-muted">Overview</span>
        </div>
      </body>
    </html>
  );
}
