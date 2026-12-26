import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import FaqList from "./FaqList";

export default function Faq() {
  return (
    <section className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: header + CTA card */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-12">
            <div>
              {/* Legacy label says "Testimonials" here; kept verbatim for the content pass */}
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">Testimonials</span>
              <h2 className="text-4xl leading-tight sm:text-5xl/none font-bold tracking-tight text-white mt-2">
                Frequently <br className="hidden sm:inline" />
                <span className="text-neutral-500">Asked Questions</span>
              </h2>
              <p className="text-neutral-400 text-sm mt-4 leading-relaxed">
                I build fast, responsive web interfaces, cross platform mobile apps, and user centered designs. Here are
                answers to clients and workflow questions.
              </p>
            </div>

            <div className="bg-[#0f0f11]/70 backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-3xl relative overflow-hidden group hover:border-neutral-500 transition-all duration-300">
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-brand/20 rounded-full blur-2xl group-hover:bg-brand/50 transition-all duration-500" />
              <h3 className="text-xl font-bold text-white mb-2">Still Have Questions?</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">Lets walk you through </p>
              <a
                href="#contact"
                className="relative group inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300"
              >
                <Brackets size="w-2 h-2" color="border-white" hover={false} />
                <span className="text-white text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase">
                  Get in Touch
                </span>
                <Icon
                  icon="lucide:arrow-up-right"
                  className="text-brand-tint ml-2 text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                />
              </a>
            </div>
          </div>

          {/* Right: staggered FAQ pills */}
          <FaqList />
        </div>
      </div>
    </section>
  );
}
