"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { aceSay } from "@/components/ace/ace-bus";
import { site } from "@/lib/site";
import Receipt, { type ReceiptData } from "./Receipt";

const services = [
  { value: "frontend", label: "Frontend Dev" },
  { value: "mobile", label: "Mobile App" },
  { value: "uiux", label: "UI/UX Design" },
  { value: "database", label: "Database" },
];

const field =
  "w-full bg-white/3 border text-white text-sm outline-hidden transition-all duration-300 placeholder:text-neutral-600 focus:bg-white/5";
const ok = "border-white/10 focus:border-neutral-500";
const wrong = "border-red-500/80 focus:border-red-500";

type Field = "name" | "email" | "message";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** First thing wrong with the form, in plain words for Ace to say */
function problem(data: FormData): [Field, string] | null {
  const v = (k: string) => String(data.get(k) ?? "").trim();
  if (!v("name")) return ["name", "What should I call you? Your name is missing."];
  if (!v("email")) return ["email", "I need your email so I can reply."];
  if (!EMAIL.test(v("email"))) return ["email", "That email doesn't look right. Check the @ and the dot."];
  if (!v("message")) return ["message", "Tell me a little about your project first."];
  if (v("message").length < 10) return ["message", "Give me a bit more detail so I know how to help."];
  return null;
}

/**
 * Contact form. Sends to Web3Forms in the background so the page stays put: Ace reacts to
 * mistakes, sending and success, and a receipt prints when it goes through.
 * Without JavaScript the plain form still posts and Web3Forms redirects to /success.
 */
export default function ContactForm() {
  const [bad, setBad] = useState<Field | null>(null);
  const [sending, setSending] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const p = problem(data);
    if (p) {
      setBad(p[0]);
      aceSay({ mood: "error", text: p[1], ms: 6000 });
      (form.elements.namedItem(p[0]) as HTMLElement | null)?.focus();
      return;
    }

    setSending(true);
    aceSay({ mood: "thinking", text: "Sending it now...", ms: 0 });
    data.delete("redirect");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("not sent");

      const chosen = data.getAll("services").map((s) => services.find((x) => x.value === s)?.label ?? String(s));
      setReceipt({
        no: `AC-${Date.now().toString(36).slice(-5).toUpperCase()}`,
        date: new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
        name: String(data.get("name")).trim(),
        services: chosen,
        note: String(data.get("message")).trim(),
      });
      form.reset();
      aceSay({ mood: "happy", text: "Got it! I'll get back to you within a day.", ms: 7000 });
    } catch {
      aceSay({ mood: "sad", text: `That didn't go through. Try again, or email me at ${site.email}.`, ms: 8000 });
    } finally {
      setSending(false);
    }
  }

  // Typing: Ace watches, and a field marked wrong clears once it's being fixed
  function onChange(e: ChangeEvent<HTMLFormElement>) {
    const name = (e.target as unknown as HTMLInputElement).name as Field;
    if (name === bad) setBad(null);
    if (name === "name" || name === "email" || name === "message") aceSay({ mood: "focus", ms: 2500 });
  }

  // Catch a wrong email as soon as they leave the field
  function onBlur(e: FocusEvent<HTMLInputElement>) {
    const v = e.target.value.trim();
    if (v && !EMAIL.test(v)) {
      setBad("email");
      aceSay({ mood: "error", text: "That email doesn't look right. Check the @ and the dot.", ms: 6000 });
    }
  }

  if (receipt) return <Receipt data={receipt} onReset={() => setReceipt(null)} />;

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      noValidate
      onSubmit={onSubmit}
      onChange={onChange}
      className="flex flex-col gap-6"
    >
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
            aria-invalid={bad === "name" || undefined}
            className={`${field} ${bad === "name" ? wrong : ok} px-4 py-3.5`}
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
            onBlur={onBlur}
            aria-invalid={bad === "email" || undefined}
            className={`${field} ${bad === "email" ? wrong : ok} px-4 py-3.5`}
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
          aria-invalid={bad === "message" || undefined}
          className={`${field} ${bad === "message" ? wrong : ok} p-4 resize-none`}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={sending}
          data-hint-label="Contact"
          data-hint="This goes straight to my inbox"
          className="w-full relative group inline-flex items-center justify-center px-6 py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer disabled:cursor-wait disabled:opacity-70"
        >
          <Brackets size="w-2 h-2" color="border-white" hover={false} />
          <span className="text-white text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase">
            {sending ? "Sending" : "Send Message"}
          </span>
          <Icon
            icon={sending ? "lucide:loader-2" : "lucide:send"}
            className={`text-brand-tint ml-2 text-base transition-transform duration-300 ${sending ? "animate-spin" : "group-hover:translate-x-1"}`}
          />
        </button>
      </div>
    </form>
  );
}
