import Link from "next/link";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { bracketButton, bracketLabel } from "@/components/bracket-button";
import { media } from "@/lib/media";
import WorkShowcase from "./WorkShowcase";

const projects = [
  {
    title: "Plugonjerseys",
    type: "E-commerce store",
    initials: "PJ",
    logo: "https://res.cloudinary.com/dvcuxyh99/image/upload/e_trim/e_make_transparent:20/f_png,w_300/acetekh/plugonjerseys-logo",
    image: "/image/plugonjerseys.png",
    caseStudy: "/projects/plug",
    live: "https://www.plugonjerseys.com",
    color: "#d6303a",
  },
  {
    title: "Crestone Living",
    type: "Interior design studio",
    initials: "CL",
    logo: "/logos/crestone.png",
    image: "/image/living.png",
    caseStudy: "/projects/crestone",
    live: "https://acetekh.github.io/Living/",
    color: "#7e8c6b",
  },
  {
    title: "Authenticated Watch Hub",
    type: "Luxury watch shop",
    initials: "AW",
    logo: "https://res.cloudinary.com/dvcuxyh99/image/upload/acetekh/logos/awh.svg",
    image: "/image/awh.png",
    caseStudy: "/projects/awh",
    live: "https://acetekh.github.io/authentic_watch_hub/",
    color: "#c18a63",
  },
].map((p) => ({ ...p, frost: media(p.image, { width: 400, blur: 1200 }) }));

export default function FeaturedProjects() {
  return (
    <>
      <span id="featured-work"> </span>
      <section className="w-full max-w-6xl mx-auto px-4 pt-16 sm:pt-24" id="projects">
        <div className="text-center">
          <span className="block leading-6 text-xs uppercase font-mono tracking-widest text-neutral-400">
            Latest Works
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Explore My Popular <span className="text-neutral-500">Projects</span>
          </h2>
        </div>

        <WorkShowcase projects={projects} />

        <div className="pb-16 sm:pb-24 flex justify-center">
          <Link
            href="/projects"
            data-hint-label="Projects"
            data-hint="See everything, sorted by type"
            className={`${bracketButton} px-8 py-4`}
          >
            <Brackets />
            <span className={bracketLabel}>
              View All Projects
              <Icon
                icon="lucide:arrow-up-right"
                className="text-base transition-transform duration-300 group-hover:translate-x-1 text-brand-tint"
              />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
