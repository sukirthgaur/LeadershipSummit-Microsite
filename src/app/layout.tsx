import type { Metadata } from "next";
import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageScripts from "@/components/PageScripts";
import { SITE_DESCRIPTION } from "@/data/site";
import "@/app/globals.css";

const jakarta = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-VariableFont_wght.ttf",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "./fonts/PlusJakartaSans-Italic-VariableFont_wght.ttf",
      style: "italic",
      weight: "200 800",
    },
  ],
  display: "swap",
  variable: "--font-jakarta",
});

const ppmori = localFont({
  src: [
    {
      path: "./fonts/PPMori-Extralight.otf",
      style: "normal",
      weight: "200",
    },
    {
      path: "./fonts/PPMori-ExtralightItalic.otf",
      style: "italic",
      weight: "200",
    },
    {
      path: "./fonts/PPMori-Regular.otf",
      style: "normal",
      weight: "400",
    },
    {
      path: "./fonts/PPMori-RegularItalic.otf",
      style: "italic",
      weight: "400",
    },
    {
      path: "./fonts/PPMori-SemiBold.otf",
      style: "normal",
      weight: "600",
    },
    {
      path: "./fonts/PPMori-SemiBoldItalic.otf",
      style: "italic",
      weight: "600",
    },
  ],
  display: "swap",
  variable: "--font-ppmori",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://leadership-summit-microsite.vercel.app"
  ),
  title: "GCC Leadership Summit 2027 | BOT Consulting — Udaipur",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "GCC Leadership Summit 2027 — Leading What's Next, Together.",
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "GCC Leadership Summit 2027 — Leading What's Next, Together.",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* Horizontal overflow is contained in globals.css rather than by a utility here:
     `overflow-x: hidden` on <body> makes it a scroll container, which silently disables
     `position: sticky` for everything inside it. See the note on the rule. */
  return (
    <html lang="en" className={`${ppmori.variable} ${jakarta.variable} ${poppins.variable} scroll-smooth`}>
      <body className="bg-[#f6fafb] font-sans text-ink antialiased">
        <div className="site-gradient-bg" aria-hidden="true" />
        <Navbar />
        {children}
        <Footer />
        <span className="grain" aria-hidden="true" />
        <PageScripts />
      </body>
    </html>
  );
}
