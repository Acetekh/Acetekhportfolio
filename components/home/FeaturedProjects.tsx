import Link from "next/link";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { media } from "@/lib/media";
import WorkShowcase from "./WorkShowcase";

const projects = [
  {
    title: "SocialLite",
    type: "Social media agency",
    initials: "SL",
    logo: "/logos/sociallite.svg",
    image: "/image/sociallite.png",
    caseStudy: "/projects/social",
    live: "https://social-lite-tau.vercel.app/",
    color: "#3b7bf0",
  },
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
    title: "Remote",
    type: "Remote work platform",
    initials: "R",
    logo: "/logos/remote.svg",
    image: "/image/remote.png",
    caseStudy: "/projects/remote",
    live: "https://remote-olive.vercel.app/",
    color: "#2db985",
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
            className="relative group inline-flex items-center justify-center px-8 py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300"
          >
            <Brackets size="w-3 h-3" color="border-white" offset />
            <span className="text-xs sm:text-sm font-mono tracking-[0.2em] uppercase text-white font-medium flex items-center gap-3">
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
