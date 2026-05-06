import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BANKSPACE INDIA 2026 | Premier Fintech Conference New Delhi",
  description:
    "BANKSPACE INDIA 2026 – India's most exclusive fintech & banking leadership summit. Join 100+ delegates, 20+ speakers & top CXOs at New Delhi, June 6, 2026. Idea. Innovation. Impact.",
  keywords: [
    "fintech conference india",
    "banking event india 2026",
    "fintech summit delhi",
    "banking innovation conference",
    "AI in banking conference",
    "fintech networking event",
    "bankspace india",
    "banking technology summit",
    "digital finance india",
    "fintech investment summit",
  ],
  authors: [{ name: "BANKSPACE INDIA" }],
  openGraph: {
    title: "BANKSPACE INDIA 2026 | Where India's Financial Future Is Decided",
    description:
      "June 6, 2026 · New Delhi, India · 100+ Delegates · 20+ Speakers · CXOs · FinTech · Investors",
    type: "website",
    locale: "en_IN",
    siteName: "BANKSPACE INDIA 2026",
  },
  twitter: {
    card: "summary_large_image",
    title: "BANKSPACE INDIA 2026",
    description: "India's Premier Fintech & Banking Leadership Summit – June 6, 2026, New Delhi",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
