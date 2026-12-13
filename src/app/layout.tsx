import type { Metadata } from "next";
import { createElement, Suspense } from "react";
import { Geist, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chillnfree.blog",
  ),
  title: {
    default: "ChillNFreeStory | Read Serialized Fiction Online",
    template: "%s | ChillNFreeStory",
  },
  description:
    "Discover serialized fiction, explore story collections, and read chapters at ChillNFreeStory.",
  alternates: {
    canonical: "/",
  },
  applicationName: "ChillNFreeStory",
  openGraph: {
    type: "website",
    siteName: "ChillNFreeStory",
    title: "ChillNFreeStory | Read Serialized Fiction Online",
    description:
      "Discover serialized fiction, explore story collections, and read chapters at ChillNFreeStory.",
  },
  twitter: {
    card: "summary",
    title: "ChillNFreeStory | Read Serialized Fiction Online",
    description:
      "Discover serialized fiction, explore story collections, and read chapters at ChillNFreeStory.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          async
          custom-element="amp-auto-ads"
          src="https://cdn.ampproject.org/v0/amp-auto-ads-0.1.js"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7463046148194445"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {createElement("amp-auto-ads", {
          type: "adsense",
          "data-ad-client": "ca-pub-7463046148194445",
        })}
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
