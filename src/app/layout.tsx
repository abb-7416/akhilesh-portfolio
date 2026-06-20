import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";

const archivoBlack = localFont({
  src: "../fonts/ArchivoBlack-Regular.ttf",
  variable: "--font-archivo-black",
  weight: "400",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Variable.ttf",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const SITE_URL = "https://kakarlaakhilesh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kakarla Akhilesh — Data Analyst & AI/Data Science Professional",
    template: "%s | Kakarla Akhilesh",
  },
  description:
    "Portfolio of Kakarla Akhilesh, a Hyderabad-based Data Analyst and AI & Data Science professional specializing in Power BI, Python, SQL, and machine learning.",
  keywords: [
    "Kakarla Akhilesh",
    "Data Analyst",
    "AI Data Science",
    "Power BI",
    "Python",
    "SQL",
    "Machine Learning",
    "Hyderabad",
    "Portfolio",
  ],
  authors: [{ name: "Kakarla Akhilesh" }],
  creator: "Kakarla Akhilesh",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Kakarla Akhilesh — Portfolio",
    title: "Kakarla Akhilesh — Data Analyst & AI/Data Science Professional",
    description:
      "Transforming complex data into actionable business insights through analytics, visualization, machine learning, and BI solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kakarla Akhilesh — Data Analyst & AI/Data Science Professional",
    description:
      "Transforming complex data into actionable business insights through analytics, visualization, machine learning, and BI solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070a",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kakarla Akhilesh",
  jobTitle: "Data Analyst | AI & Data Science Professional",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  url: SITE_URL,
  sameAs: [
    "https://www.linkedin.com/in/kakarla-akhilesh",
    "https://github.com/kakarla-akhilesh",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
