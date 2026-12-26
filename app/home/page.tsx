import type { Metadata } from "next";
import SiteNav from "@/components/site-nav/SiteNav";
import Footer from "@/components/Footer";
import AceHint from "@/components/AceHint";
import Hero from "@/components/home/Hero";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Stack from "@/components/home/Stack";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import Dock from "@/components/home/Dock";
import "@/components/home/home.css";

export const metadata: Metadata = {
  title: { absolute: "ACETEKH Home" },
  alternates: { canonical: "/home" },
};

const defaultHint = { label: "Ace Hint", text: "Explore my work, stack, and get in touch below." };
const initialHint = { label: "ACE Hint", text: "Welcome! Explore my work, stack, and get in touch below." };
const timedHints = [
  { at: 4500, label: "Ace Hint", text: "Scroll down to see projects, my stack, and testimonials." },
  { at: 9500, label: "Ace Hint", text: "Ready to work together? Hit Hire Me to jump to the contact form." },
];

export default function HomePage() {
  return (
    // overflow-x-clip (not hidden) so the sticky FAQ column keeps working
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-clip pb-28">
      <SiteNav homeHref="/" />

      <main className="w-full max-w-7xl mx-auto px-4 py-8 grow">
        <Hero />
        <FeaturedProjects />
        <About />
        <Services />
        <Stack />
        <Testimonials />
        <Faq />
      </main>

      <Contact />
      <Footer />

      <AceHint defaultHint={defaultHint} initialHint={initialHint} timed={timedHints} aboveDock />
      <Dock />
    </div>
  );
}
