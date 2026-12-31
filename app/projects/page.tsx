import type { Metadata } from "next";
import Ace from "@/components/ace/Ace";
import Footer from "@/components/Footer";
import Dock from "@/components/home/Dock";
import ProjectArchive from "@/components/projects/ProjectArchive";
import SiteNav from "@/components/site-nav/SiteNav";
import "@/components/projects/projects.css";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div className="projects-page bg-neutral-950 text-white min-h-screen flex flex-col justify-between relative overflow-x-clip">
      <SiteNav />

      <main className="w-full max-w-7xl mx-auto px-4 py-12 flex-grow mt-10">
        <ProjectArchive />
      </main>

      <Footer />

      <Ace
        aboveDock
        contact
        greeting="This is everything I've built. Use the filters to narrow it down."
        nudges={[{ at: 12000, text: "Tap a card for the full story, or the arrow for the live site." }]}
        ask="Seen something you like? Tap me and let's talk."
      />
      <Dock page="projects" />
    </div>
  );
}
