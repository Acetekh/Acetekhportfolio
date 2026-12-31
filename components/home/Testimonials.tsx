"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { rowOne, rowTwo, type Testimonial } from "./testimonials-data";
import ClientStories from "./ClientStories";
import type { ClientStory } from "./client-stories";

function VerifiedBadge() {
  return (
    <svg className="w-4 h-4 text-[#1d9bf0] fill-current" viewBox="0 0 24 24" aria-hidden>
      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.19.46-1.39.02-2.97-1.1-3.83-1.12-.86-2.67-.86-3.79 0-.52-1.31-1.76-2.19-3.19-2.19s-2.67.88-3.19 2.19c-1.12-.86-2.67-.86-3.79 0-1.12.86-1.56 2.44-1.1 3.83C2.68 9.33 1.8 10.57 1.8 12s.88 2.67 2.19 3.19c-.46 1.39-.02 2.97 1.1 3.83 1.12.86 2.67.86 3.79 0 .52 1.31 1.76 2.19 3.19 2.19s2.67-.88 3.19-2.19c1.12.86 2.67.86 3.79 0 1.12-.86 1.56-2.44 1.1-3.83 1.31-.52 2.19-1.76 2.19-3.19zm-11.71 4.2l-3.54-3.54 1.41-1.41 2.13 2.12 6.36-6.36 1.41 1.41-7.77 7.78z" />
    </svg>
  );
}

function Card({ t, onOpen }: { t: Testimonial; onOpen: (t: Testimonial) => void }) {
  return (
    <div className="w-[350px] sm:w-[420px] bg-[#0f0f11]/70 backdrop-blur-md border border-white/10 hover:border-neutral-500 p-6 rounded-3xl transition-all duration-300 shrink-0 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Image
              src={t.avatar}
              alt={t.alt}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover border border-white/10"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-white font-semibold text-sm">{t.name}</h4>
                <VerifiedBadge />
              </div>
              <p className="text-neutral-400 text-xs">{t.role}</p>
            </div>
          </div>
          <Icon
            icon="lucide:quote"
            className="text-neutral-600 group-hover:text-brand-tint transition-colors duration-300 text-xl"
          />
        </div>
        <p className="text-neutral-300 text-sm leading-relaxed line-clamp-4">{t.text}</p>
      </div>
      <button
        type="button"
        onClick={() => onOpen(t)}
        data-hint-label="Testimonial"
        data-hint="Read the whole review"
        className="mt-3 text-xs font-mono text-brand-tint hover:underline cursor-pointer text-left self-start flex items-center gap-1"
      >
        Read more <Icon icon="lucide:arrow-up-right" className="text-xs" />
      </button>
    </div>
  );
}

export default function Testimonials({ stories }: { stories: ClientStory[] }) {
  // keep the review while the modal fades out
  const [active, setActive] = useState<Testimonial["modal"] | null>(null);
  const [open, setOpen] = useState(false);

  const openModal = (t: Testimonial) => {
    setActive(t.modal);
    setOpen(true);
  };
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <section className="py-24 relative overflow-hidden z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 px-6">
          <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">Testimonials</span>
          <h2 className="text-4xl leading-tight sm:text-5xl/none font-bold tracking-tight text-white mt-2">
            What clients <span className="text-neutral-500">say</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <ClientStories stories={stories} />
        </div>

        <h3 className="text-center text-xl sm:text-2xl font-bold tracking-tight text-white mt-24 mb-10 px-6">
          People I&apos;ve <span className="text-neutral-500">worked with</span>
        </h3>

        <div className="marquee-container relative w-full overflow-hidden flex flex-col gap-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-48 bg-linear-to-r from-black via-black/70 to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-48 bg-linear-to-l from-black via-black/70 to-transparent z-20" />

          <div className="flex overflow-hidden">
            <div className="animate-marquee-left flex gap-6">
              {rowOne.map((t) => (
                <Card key={t.name} t={t} onOpen={openModal} />
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden">
            <div className="animate-marquee-right flex gap-6">
              {rowTwo.map((t) => (
                <Card key={t.name} t={t} onOpen={openModal} />
              ))}
            </div>
          </div>
        </div>

        {/* the faq below rises into this section here */}
        <div className="notch faq-notch" aria-hidden />
      </section>

      {/* outside the section so its z-index doesn't trap the modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-labelledby="testimonial-modal-name"
        onClick={(e) => e.target === e.currentTarget && close()}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all duration-300 ${open ? "" : "opacity-0 pointer-events-none"}`}
      >
        <div
          className={`bg-[#0f0f11] border border-white/10 max-w-lg w-full rounded-3xl p-6 sm:p-8 relative shadow-2xl transition-transform duration-300 ${open ? "scale-100" : "scale-95"}`}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            tabIndex={open ? 0 : -1}
            className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-xl bg-white/3 border border-white/10 hover:border-white/30 transition-all cursor-pointer"
          >
            <Icon icon="lucide:x" className="text-lg flex" />
          </button>

          <div className="flex items-center gap-3 mb-6 pr-8">
            {active && (
              <Image
                src={active.avatar}
                alt=""
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover border border-white/10"
              />
            )}
            <div>
              <div className="flex items-center gap-1.5">
                <h3 id="testimonial-modal-name" className="text-white font-semibold text-base">
                  {active?.name}
                </h3>
                <VerifiedBadge />
              </div>
              <p className="text-neutral-400 text-xs">{active?.role}</p>
            </div>
          </div>

          <div className="max-h-[60vh] overflow-y-auto pr-2">
            <p className="text-neutral-300 text-sm leading-relaxed whitespace-pre-line">{active?.message}</p>
          </div>
        </div>
      </div>
    </>
  );
}
