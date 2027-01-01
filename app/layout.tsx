import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { media } from "@/lib/media";
import BottomBlur from "@/components/BottomBlur";
import PageWipe from "@/components/PageWipe";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = "ACETEKH | Frontend Developer & UI/UX Designer";
const description =
  "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | ACETEKH" },
  description,
  icons: { icon: media(site.logo, { width: 64 }) },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: "Explore my latest projects, case studies, and UI/UX design work.",
    images: [media(site.logo, { width: 1200 })],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Explore my latest projects, case studies, and UI/UX design work.",
    images: [media(site.logo, { width: 1200 })],
  },
};

// lets the page and the bottom blur reach the bottom of the phone screen
export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        {children}
        <BottomBlur />
        <PageWipe />
      </body>
    </html>
  );
}
