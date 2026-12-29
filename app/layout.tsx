import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/site";
import BottomBlur from "@/components/BottomBlur";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = "ACETEKH — Frontend Developer & UI/UX Designer Portfolio";
const description =
  "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | ACETEKH" },
  description,
  icons: { icon: site.logo },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: "Explore my latest projects, case studies, and UI/UX design work.",
    images: [site.logo],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Explore my latest projects, case studies, and UI/UX design work.",
    images: [site.logo],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        {children}
        <BottomBlur />
      </body>
    </html>
  );
}
