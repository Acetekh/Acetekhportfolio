import { Icon } from "@iconify/react";
import { site } from "@/lib/site";
import ContactForm from "./ContactForm";

const actionCard =
  "group flex items-center justify-between p-4 bg-[#121216]/90 hover:bg-[#121216] border border-white/10 hover:border-neutral-500 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-xl";

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-x-hidden z-10 border-t border-white/5 bg-[#0b0b0e]">
      {/* Full-bleed map background */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-25 pointer-events-none">
        <div className="absolute inset-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125 brightness-50" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center">
          <div className="bg-black/90 border border-brand-tint/50 px-3 py-1 rounded-sm text-[11px] font-mono text-brand-tint mb-1">
            Lagos, Nigeria
          </div>
          <div className="w-4 h-4 bg-brand-tint rounded-full flex items-center justify-center shadow-[0_0_25px_#e75681]">
            <div className="w-1.5 h-1.5 bg-black rounded-full" />
          </div>
        </div>
      </div>

      {/* Vignette to blend the map edges */}
      <div className="absolute inset-0 bg-linear-to-t from-[#0b0b0e] via-transparent to-[#0b0b0e] pointer-events-none z-0" />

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

          <div className="lg:col-span-7">
            <div className="bg-[#121216]/95 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl relative shadow-2xl">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
