import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Preloader from "@/components/layout/Preloader";
import SiteHeader from "@/components/layout/SiteHeader";
import FooterCrowd from "@/components/layout/FooterCrowd";
import {
  SITE_NAME,
  SITE_ROLE,
  SITE_DESCRIPTION,
  SITE_URL,
  OG_IMAGE,
} from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#171716" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_ROLE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  category: "technology",
  keywords: [
    "Gurarpit Singh",
    "Applied AI Engineer",
    "ML Systems Researcher",
    "ICMR",
    "Adobe Student Insider",
    "Project LEAN",
    "ARES",
    "VibroBraille",
    "AETHER",
    "LLM Compression",
    "Model Calibration",
    "Lean 4 Formal Verification",
    "Quantum Error Correction",
    "Assistive Technology",
    "New Delhi",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: true,
    telephone: true,
    address: false,
  },
  openGraph: {
    title: `${SITE_NAME} | ${SITE_ROLE}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/webp",
        alt: `${SITE_NAME} — ${SITE_ROLE}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_ROLE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
    creator: "@GurarpitS66760",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} — Portfolio`,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-IN",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/media/gurarpit-portrait.webp`,
      jobTitle: SITE_ROLE,
      email: "mailto:gurarpit.sml@gmail.com",
      telephone: "+91-9805074750",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      worksFor: [
        {
          "@type": "Organization",
          name: "Indian Council of Medical Research (ICMR)",
          url: "https://www.icmr.gov.in/",
        },
        {
          "@type": "Organization",
          name: "Adobe",
          url: "https://www.adobe.com/",
        },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Vivekananda Institute of Professional Studies (VIPS-TC), GGSIPU",
        url: "https://vipstc.edu.in/",
      },
      sameAs: [
        "https://www.linkedin.com/in/gurarpitsinghh/",
        "https://github.com/gurarpitzz",
        "https://scholar.google.com/citations?user=VDbqG9cAAAAJ&hl=en",
        "https://bocciaindia.com/",
      ],
      knowsAbout: [
        "Applied AI",
        "Machine Learning Systems",
        "Model Calibration",
        "LLM Compression",
        "Evaluation Harnesses",
        "Formal Verification in Lean 4",
        "Scientific Computing",
        "Assistive Technology",
        "Cyber Deception",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      name: "Scalable Contact-Gated Stochastic Operators and Universal Reduction Laws for Macromolecular Protein Dynamics, Allostery, and Kinetics",
      author: [{ "@type": "Person", name: SITE_NAME }],
      url: "https://www.biorxiv.org/content/10.64898/2026.11.01.763458v1",
      datePublished: "2026-11-01",
      publisher: { "@type": "Organization", name: "bioRxiv" },
    },
    {
      "@type": "ScholarlyArticle",
      name: "ARES: Autonomous Real-time Evaluation System",
      author: [{ "@type": "Person", name: SITE_NAME }],
      url: "https://www.researchsquare.com/article/rs-6973364/v1",
      datePublished: "2025-10-14",
      publisher: { "@type": "Organization", name: "Research Square" },
    },
    {
      "@type": "ScholarlyArticle",
      name: "AETHER: Autonomous Evolving Tamper-Proof Honeypot Ecosystem with Reactive Intelligence",
      author: [{ "@type": "Person", name: SITE_NAME }],
      url: "https://www.techrxiv.org/users/938624/articles/1308701-aether-autonomous-evolving-tamper-proof-honeypot-ecosystem-with-reactive-intelligence",
      datePublished: "2025-07-17",
      publisher: { "@type": "Organization", name: "TechRxiv" },
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KQRJ3DPK"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="preload"
          as="image"
          href="/media/gurarpit-portrait.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <GoogleAnalytics gaId="G-W8CHP25CZN" />
      <body className="min-h-screen bg-canvas text-ink antialiased overflow-x-hidden">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KQRJ3DPK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Preloader />
        <SiteHeader />
        <main>{children}</main>
        <FooterCrowd />
      </body>
    </html>
  );
}
