import Image from "next/image";
import { Icon } from "@iconify/react";
import { site } from "@/lib/site";
import ContactChat from "./ContactChat";

const actionCard =
  "group flex items-center justify-between p-4 bg-[#121216]/90 hover:bg-[#121216] border border-white/10 hover:border-neutral-500 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-xl";

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-x-hidden z-10 border-t border-white/5 bg-[#0b0b0e]">
      <Image
        src="/image/contactbg.jpeg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center z-0 pointer-events-none"
      />
      <div className="absolute inset-0 z-0 pointer-events-none bg-linear-to-b from-[#0b0b0e] via-black/60 to-[#0b0b0e]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-neutral-700 rounded-full w-fit backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/50 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-tint" />
              </span>
              <span className="text-xs font-mono text-brand-tint uppercase tracking-widest">
                Lagos, Nigeria • Available
              </span>
            </div>

            <h2 className="text-4xl leading-[1.1] sm:text-5xl/none font-bold tracking-tight text-white">
              Let’s build <br />
              <span className="text-neutral-500">something great.</span>
            </h2>

            <div className="flex flex-col gap-3 mt-2">
              <a href={`mailto:${site.email}`} className={actionCard}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/4 border border-white/10 rounded-xl flex items-center justify-center text-white transition-all duration-300">
                    <Icon icon="lucide:mail" className="text-xl" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Email us</span>
                    <span className="text-xs text-neutral-400 group-hover:text-neutral-200 transition-colors">
                      {site.email}
                    </span>
                  </div>
                </div>
                <Icon
                  icon="lucide:arrow-up-right"
                  className="text-neutral-400 text-xl group-hover:text-brand-tint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 mr-2"
                />
              </a>

              <a href={`tel:${site.phone}`} className={actionCard}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/4 border border-white/10 rounded-xl flex items-center justify-center text-white transition-all duration-300">
                    <Icon icon="lucide:phone-call" className="text-xl" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Call us</span>
                    <span className="text-xs text-neutral-400 group-hover:text-neutral-200 transition-colors">
                      +234 916 727 0900
                    </span>
                  </div>
                </div>
                <Icon
                  icon="lucide:arrow-up-right"
                  className="text-neutral-400 text-xl group-hover:text-brand-tint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 mr-2"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex lg:justify-end">
            <div className="w-full max-w-md bg-[#121216]/85 backdrop-blur-xl border border-white/10 p-5 sm:p-6 rounded-[28px] shadow-2xl flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="relative grid place-items-center w-10 h-10 rounded-full bg-white">
                  <Image src={site.logo} alt="" width={22} height={21} />
                  <span className="absolute right-0 bottom-0 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-[#121216]" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="flex items-center gap-1 text-sm font-semibold text-white">
                    Acetekh
                    <Icon icon="ic:round-verified" className="text-[#1d9bf0]" aria-hidden />
                  </span>
                  <span className="text-xs text-neutral-400">online</span>
                </span>
              </div>
              <p className="w-fit max-w-[85%] bg-brand text-white text-[15px] leading-snug px-4 py-2.5 rounded-[18px] rounded-bl-md">
                Hey 👋 got a project in mind? Let&rsquo;s talk
              </p>
              <ContactChat />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
