import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import NotifyForm from "@/components/misc/NotifyForm";

export const metadata: Metadata = {
  title: "Coming Soon",
};

const consoleBracket = "absolute w-3 h-3 border-brand-tint";

export default function ComingSoonPage() {
  return (
    <div className="bg-[#050507] text-neutral-200 font-sans min-h-screen flex flex-col justify-between selection:bg-brand selection:text-white overflow-x-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Navigation */}
      <header className="w-full relative z-10 border-b border-neutral-800 bg-[#050507]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link
            href="/projects"
            className="relative group inline-flex items-center justify-center px-4 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 transition-all duration-300"
          >
            <Brackets />
            <span className="text-xs font-mono tracking-[0.15em] uppercase text-white font-semibold flex items-center gap-2 whitespace-nowrap">
              <Icon
                icon="lucide:arrow-left"
                className="text-sm text-brand-tint transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back To Projects
            </span>
          </Link>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-grow flex items-center py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Terminal Console Box */}
            <div className="lg:col-span-7">
              <div className="bg-[#0b0b0f] border border-white/10 p-6 sm:p-8 relative shadow-2xl">
                <span className={`${consoleBracket} -top-1 -left-1 border-t-2 border-l-2`} />
                <span className={`${consoleBracket} -top-1 -right-1 border-t-2 border-r-2`} />
                <span className={`${consoleBracket} -bottom-1 -left-1 border-b-2 border-l-2`} />
                <span className={`${consoleBracket} -bottom-1 -right-1 border-b-2 border-r-2`} />

                <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4 font-mono text-xs text-neutral-500">
                  <span>DEV ENVIRONMENT // TERMINAL</span>
                  <span className="text-brand-tint">STATUS: IN PROGRESS</span>
                </div>

                {/* Mock Console Output */}
                <div className="bg-black/70 border border-neutral-800 p-4 font-mono text-xs text-neutral-400 space-y-2 h-64 overflow-hidden flex flex-col justify-end">
                  <p className="text-neutral-600">&gt; GIT INIT CASE STUDY ASSETS...</p>
                  <p className="text-neutral-600">&gt; COMPILING UI/UX FRONT END &amp; MOBILE APP</p>
                  <p className="text-neutral-500">&gt; GIT ADD &amp; .</p>
                  <p className="text-brand-tint">&gt; GIT STATUS: EVERYTHING UP TO DATE</p>
                  <p className="text-emerald-400 font-semibold animate-pulse">&gt; _ WAITING FOR COMMIT -M</p>
                </div>
              </div>
            </div>

            {/* Right: Content & Form */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">
                  [02 / CASE STUDY]
                </span>
                <h1 className="text-4xl sm:text-5xl font-black text-white uppercase italic tracking-tight">
                  Build In <br />
                  Progress.
                </h1>
              </div>

              <p className="text-neutral-400 text-sm font-light leading-relaxed">
                This project study is actively being prepared for documentation. Enter your email below to get notified
                when access opens up.
              </p>

              <NotifyForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
