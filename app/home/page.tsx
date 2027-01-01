import type { Metadata } from "next";
import SiteNav from "@/components/site-nav/SiteNav";
import Footer from "@/components/Footer";
import Ace from "@/components/ace/Ace";
import Hero from "@/components/home/Hero";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Stack from "@/components/home/Stack";
import Testimonials from "@/components/home/Testimonials";
import { clientStories } from "@/components/home/client-stories";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import Dock from "@/components/home/Dock";
import "@/components/home/home.css";

export const metadata: Metadata = {
  title: { absolute: "ACETEKH | Frontend Developer & UI/UX Designer" },
  alternates: { canonical: "/home" },
};

const greeting = "Hey, I'm Ace. Point at anything and I'll tell you what it does.";
const nudges = [{ at: 16000, text: "Want to work together? Tap Say hi on the dock." }];

export default function HomePage() {
  return (
    // clip instead of hidden so the sticky FAQ column still works
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-clip">
      <SiteNav homeHref="/" />

      <main className="w-full max-w-7xl mx-auto px-4 py-8 grow">
        <Hero />
        <FeaturedProjects />
        <About />
        <Services />
        <Stack />
        <Testimonials stories={clientStories} />
        <Faq />
      </main>

      <Contact />
      <Footer />

      <Ace greeting={greeting} nudges={nudges} aboveDock />
      <Dock />
    </div>
  );
}
