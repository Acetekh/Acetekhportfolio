import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import Reveal from "@/components/Reveal";

const projects = [
  {
    title: "SocialLite",
    category: "Frontend / Social Media Platform",
    image: "/image/sociallite.png",
    href: "https://social-lite-tau.vercel.app/",
    description:
      "SocialLite is a social media platform that allows users to connect, share content, and engage with a community. It features a user friendly interface, real time updates, and various tools for content creation and interaction.",
  },
  {
    title: "Plugonjerseys",
    category: "Frontend / E-Commerce",
    image: "/image/plugonjerseys.png",
    href: "https://www.plugonjerseys.com",
    description:
      "Plugonjerseys is an e-commerce platform that specializes in selling high quality sports jerseys. It offers a seamless shopping experience, secure payment option through whatsapp, and a wide range of products for sports enthusiasts.",
  },
  {
    title: "Remote",
    category: "Frontend / Remote Work Platform",
    image: "/image/remote.png",
    href: "https://remote-olive.vercel.app/",
    description:
      "Remote work platform for seamless collaboration, connections, and communication. connect remote professionals, manage projects, and foster a productive virtual work environment.",
  },
];

export default function FeaturedProjects() {
  return (
    <>
      <span id="featured-work"> </span>
      <section className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-24" id="projects">
        <div className="text-center mb-16">
          <span className="block leading-6 text-xs uppercase font-mono tracking-widest text-neutral-400">
            Latest Works
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Explore My Popular <span className="text-neutral-500">Projects</span>
          </h2>
        </div>

        <div className="space-y-24">
          {projects.map((p, i) => {
            // Odd rows flip: text left, image right (on lg)
            const flipped = i % 2 === 1;
            return (
              <Reveal
                key={p.title}
                delay={i * 90}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-7 relative group ${flipped ? "order-1 lg:order-2" : ""}`}>
                  <div className="relative w-full h-[340px] sm:h-[420px] bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                    <Image
                      src={p.image}
                      alt="Project Mockup"
                      fill
                      sizes="(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-5 ${flipped ? "pr-0 lg:pr-4 order-2 lg:order-1" : "pl-0 lg:pl-4"}`}>
                  <span className="block leading-6 text-xs font-mono font-semibold tracking-wider text-brand-tint/70">
                    {p.category}
                  </span>
                  <h3 className="mt-4 text-2xl sm:text-4xl/10 font-bold tracking-tight text-white leading-tight">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-neutral-400 text-sm leading-relaxed sm:text-base/6">{p.description}</p>
                  <div className="mt-4 pt-2">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${p.title} live site`}
                      data-hint-label="Live Link"
                      data-hint="Click to open the live deployment"
                      className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 hover:border-brand-tint/70 text-white hover:text-brand-tint/70 flex items-center justify-center transition-all duration-300 hover:scale-105"
                    >
                      <Icon icon="lucide:arrow-up-right" className="text-xl" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* View more projects */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <Link
            href="/projects"
            data-hint-label="Projects"
            data-hint="See all my work with category filters"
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
