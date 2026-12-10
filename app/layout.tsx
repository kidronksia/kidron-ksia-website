import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Public_Sans } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import Chatbot from "@/components/Chatbot";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
});

const body = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name}`,
    template: `%s | ${site.shortName}`,
  },
  description:
    "Security guard, investigation, and security consulting services. Send an inquiry and we will get back to you.",
  openGraph: {
    title: site.name,
    description:
      "Security guard, investigation, and security consulting services.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#17261f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col bg-fog text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <Chatbot />
      </body>
    </html>
  );
}