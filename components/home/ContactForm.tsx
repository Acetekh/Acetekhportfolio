"use client";

import type { FormEvent } from "react";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { site } from "@/lib/site";

const services = [
  { value: "frontend", label: "Frontend Dev" },
  { value: "mobile", label: "Flutter App" },
  { value: "uiux", label: "UI/UX Design" },
  { value: "database", label: "Database" },
];

const field =
  "w-full bg-white/3 border border-white/10 focus:border-neutral-500 text-white text-sm outline-hidden transition-all duration-300 placeholder:text-neutral-600 focus:bg-white/5";

/** Posts straight to Web3Forms, which redirects to /success. */
export default function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const data = new FormData(e.currentTarget);
    const filled = (k: string) => String(data.get(k) ?? "").trim() !== "";
    if (!filled("name") || !filled("email") || !filled("message")) {
      e.preventDefault();
      alert("Please fill in all required fields.");
    }
  }

  return (
    <form action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit} className="flex flex-col gap-6">
      <input type="hidden" name="access_key" value={site.web3formsKey} />
      <input type="hidden" name="redirect" value={`${site.url}/success`} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            required
            className={`${field} px-4 py-3.5`}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your.email@example.com"
            required
            className={`${field} px-4 py-3.5`}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Services Needed</span>
        <div className="flex flex-wrap gap-2 pt-1">
          {services.map((s) => (
            <label key={s.value} className="cursor-pointer">
              <input type="checkbox" name="services" value={s.value} className="peer sr-only" />
              <span className="inline-block text-xs font-mono text-neutral-400 px-4 py-2 bg-white/3 border border-white/10 peer-checked:border-brand-tint peer-checked:text-brand-tint peer-checked:bg-brand/40 peer-focus-visible:border-neutral-500 transition-all duration-300">
                {s.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell me about your project, timeline, or scope..."
          required
          className={`${field} p-4 resize-none`}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          data-hint-label="Contact"
          data-hint="Sends your message straight to my inbox"
          className="w-full relative group inline-flex items-center justify-center px-6 py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer"
        >
          <Brackets size="w-2 h-2" color="border-white" hover={false} />
          <span className="text-white text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase">
            Send Message
          </span>
          <Icon
            icon="lucide:send"
            className="text-brand-tint ml-2 text-base group-hover:translate-x-1 transition-transform duration-300"
          />
        </button>
      </div>
    </form>
  );
}
