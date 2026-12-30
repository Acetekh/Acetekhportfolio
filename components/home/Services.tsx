import Image from "next/image";
import Reveal from "@/components/Reveal";

const card = "group relative rounded-3xl overflow-hidden flex flex-col justify-end";
const art =
  "object-contain transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:-rotate-2";
const dark = "text-[#17171c]";

export default function Services() {
  return (
    <section id="services" className="py-24 max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">My Services</span>
        <h2 className="text-4xl leading-tight sm:text-5xl/none font-bold tracking-tight text-white mt-2">
          Services Designed For <span className="text-neutral-500">Modern Products</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <Reveal delay={0} className={`${card} bg-[#ffcb1f] lg:row-span-2 min-h-[540px]`}>
          {/* stop above the text so the phone never runs into the heading */}
          <div className="absolute inset-x-0 top-0 bottom-44">
            <Image
              src="/image/services-bold-mobile-cutout.png"
              alt="Phone with app screens"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className={`${art} object-top`}
            />
          </div>
          <div className={`p-8 relative ${dark}`}>
            <h3 className="text-2xl font-bold mb-3">Mobile App Development</h3>
            <p className="text-sm leading-relaxed opacity-80">
              Mobile apps for iPhone and Android built with React Native. Fast, smooth and they feel at home on
              both.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90} className={`${card} bg-[#ff4f7b] lg:col-span-2 min-h-[420px] lg:min-h-[260px] lg:justify-center`}>
          {/* the wide image leaves no room for text below lg, so smaller screens get the stacked one */}
          <Image
            src="/image/services-bold-uiux-small-cutout.png"
            alt="Interface wireframe with a cursor"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`${art} object-top lg:hidden`}
          />
          <Image
            src="/image/services-bold-uiux-cutout.png"
            alt="Interface wireframe with a cursor"
            fill
            sizes="66vw"
            className={`${art} object-right hidden lg:block`}
          />
          <div className={`p-8 relative max-w-md ${dark}`}>
            <h3 className="text-2xl font-bold mb-2">UI/UX &amp; Interactive Systems</h3>
            <p className="text-sm leading-relaxed opacity-80">
              Designing accessible user interfaces, component design systems, and wireframes in Figma before writing a
              single line of code.
            </p>
          </div>
        </Reveal>

        <SmallCard
          delay={180}
          bg="bg-[#3b55f6]"
          ink="text-white"
          image="/image/services-bold-frontend-cutout.png"
          alt="Code window"
          title="Frontend Web Dev"
          text="Building fast, responsive web interfaces using Tailwind CSS and modern DOM structures optimized for user retention."
        />

        <SmallCard
          delay={270}
          bg="bg-[#a6e22e]"
          ink={dark}
          image="/image/services-bold-database-cutout.png"
          alt="Stacked database discs"
          title="Database Architecture"
          text="Designing clean relational and document schemas using MySQL, PostgreSQL, and MongoDB for seamless data persistence."
        />
      </div>
    </section>
  );
}

function SmallCard(props: {
  delay: number;
  bg: string;
  ink: string;
  image: string;
  alt: string;
  title: string;
  text: string;
}) {
  return (
    <Reveal delay={props.delay} className={`${card} ${props.bg} min-h-[320px] lg:min-h-[340px]`}>
      <Image src={props.image} alt={props.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className={`${art} object-top`} />
      <div className={`p-8 relative ${props.ink}`}>
        <h3 className="text-lg font-bold mb-2">{props.title}</h3>
        <p className="text-xs leading-relaxed opacity-80">{props.text}</p>
      </div>
    </Reveal>
  );
}
