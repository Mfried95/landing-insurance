import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "./lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Insurance Broker in Toronto & the GTA | Auto, Home & Business | Rate Shop Ontario",
    template: `%s | ${SITE.name}`,
  },
  description:
    "RIBO-licensed Ontario insurance broker helping drivers, homeowners, renters and businesses compare auto, home and commercial insurance.",
  icons: { icon: "/assets/ori.svg" },
  openGraph: { siteName: SITE.name, type: "website", locale: "en_CA" },
  robots: { index: true, follow: true },
  verification: { google: "nHql2_c6aT6MHW_PtHnhDqr1DfG99rn5lNVC1FH8484" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        {/* Google Analytics, loaded on every page */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE.gaId}');`}
        </Script>
      </body>
    </html>
  );
}
