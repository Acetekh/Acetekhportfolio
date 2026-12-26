import Image from "next/image";
import { Icon } from "@iconify/react";
import Reveal from "@/components/Reveal";

const card =
  "group relative bg-neutral-900/40 backdrop-blur-md border border-white/10 hover:border-neutral-500 rounded-3xl overflow-hidden transition-all duration-500 flex flex-col justify-between";

export default function Services() {
  return (
    <section id="services" className="py-24 max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">My Services</span>
        <h2 className="text-4xl leading-tight sm:text-5xl/none font-bold tracking-tight text-white mt-2">
          Services Designed For <span className="text-neutral-500">Modern Products</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {/* 1. Featured: mobile app development */}
        <Reveal delay={0} className={`${card} md:row-span-2 min-h-[500px]`}>
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/image/mobileapp.jpg"
              alt="Mobile App UI Mockup"
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-b from-[#0b0c0e]/90 via-[#0b0c0e]/60 to-transparent" />
          </div>
          <div className="p-8 z-10 relative">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-brand-tint backdrop-blur-lg">
              <Icon icon="lucide:smartphone" className="text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Mobile App Development</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Crafting high-performance, native-feel cross-platform mobile applications using Flutter and Dart with
              reactive state management and fluid animations.
            </p>
          </div>
        </Reveal>

        {/* 2. UI/UX & interactive design */}
        <Reveal delay={90} className={`${card} md:col-span-2 min-h-[260px]`}>
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/image/uiuxwireframe.jpg"
              alt="Figma UI Design"
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#0b0c0e]/95 via-[#0b0c0e]/70 to-[#0b0c0e]/20" />
          </div>
          <div className="p-8 z-10 relative h-full flex flex-col justify-between max-w-xl">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-brand-tint backdrop-blur-lg">
                <Icon icon="lucide:figma" className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">UI/UX &amp; Interactive Systems</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">
                Designing accessible user interfaces, component design systems, and wireframes in Figma before writing a
                single line of code.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3. Frontend web development */}
        <SmallCard
          delay={180}
          image="/image/frontend.jpg"
          alt="Frontend Web Development"
          icon="lucide:code-2"
          title="Frontend Web Dev"
          text="Building fast, responsive web interfaces using Tailwind CSS and modern DOM structures optimized for user retention."
        />

        {/* 4. Database & architecture */}
        <SmallCard
          delay={270}
          image="/image/database.jpg"
          alt="Database Node Architecture"
          icon="lucide:database"
          title="Database Architecture"
          text="Designing clean relational and document schemas using MySQL, PostgreSQL, and MongoDB for seamless data persistence."
        />
      </div>
    </section>
  );
}

function SmallCard(props: { delay: number; image: string; alt: string; icon: string; title: string; text: string }) {
  return (
    <Reveal delay={props.delay} className={`${card} min-h-[280px]`}>
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={props.image}
          alt={props.alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0b0c0e]/95 via-[#0b0c0e]/60 to-transparent" />
      </div>
      <div className="p-8 z-10 relative h-full flex flex-col justify-end">
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-brand-tint backdrop-blur-lg">
          <Icon icon={props.icon} className="text-xl" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{props.title}</h3>
        <p className="text-neutral-300 text-xs leading-relaxed">{props.text}</p>
      </div>
    </Reveal>
  );
}
