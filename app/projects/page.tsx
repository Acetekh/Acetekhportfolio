import type { Metadata } from "next";
import AceHint from "@/components/AceHint";
import Footer from "@/components/Footer";
import ProjectArchive from "@/components/projects/ProjectArchive";
import SpeakToMe from "@/components/projects/SpeakToMe";
import SiteNav from "@/components/site-nav/SiteNav";
import "@/components/projects/projects.css";

export const metadata: Metadata = {
  title: { absolute: "All Projects" },
};

export default function ProjectsPage() {
  return (
    <div className="projects-page bg-neutral-950 text-white min-h-screen flex flex-col justify-between relative overflow-x-hidden pb-32">
      <SiteNav />

      <main className="w-full max-w-7xl mx-auto px-4 py-12 flex-grow mt-10">
        <ProjectArchive />
      </main>

      <Footer />

      <SpeakToMe />

      <AceHint
        defaultHint={{ label: "Ace Hint", text: "Welcome to my projects archive! Explore my latest work below." }}
        timed={[
          {
            at: 4500,
            label: "ACE Assistant",
            text: "Click to view case study or the live link arrow on any project card.",
          },
          {
            at: 9500,
            label: "ACE Assistant",
            text: "Click ACETEKH in the top left anytime to head back home.",
          },
        ]}
      />
    </div>
  );
}
