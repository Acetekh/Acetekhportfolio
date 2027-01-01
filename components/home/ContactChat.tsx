"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { site } from "@/lib/site";
import Receipt, { type ReceiptData } from "./Receipt";
import "./chat.css";

const services = ["Frontend Dev", "Mobile App", "UI/UX Design", "Database"];
const OTHER = "Other";
const HI = "Just saying hi";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Step = "name" | "services" | "details" | "email" | "sending" | "failed" | "done";
type Msg = { id: number; me: boolean; text?: string; receipt?: ReceiptData; time: string; react?: string; seen?: boolean };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const clock = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date());
const first = (name: string) => name.split(/\s+/)[0];
// a little wobble so the timing never feels scripted
const jitter = (ms: number) => Math.round(Math.random() * ms);

export default function ContactChat() {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const run = useRef(0);
  const answers = useRef({ name: "", services: [] as string[], details: "", email: "" });
  const detailsId = useRef(0);
  const ids = useRef(0);

  const [on, setOn] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<Step>("name");
  const [picked, setPicked] = useState<string[]>([]);
  const [text, setText] = useState("");

  const push = (m: Omit<Msg, "id" | "time">) => {
    const id = ++ids.current;
    setMsgs((all) => [...all, { ...m, id, time: clock() }]);
    return id;
  };

  // my replies: read their message, then type each line out
  async function say(lines: (string | ReceiptData)[]) {
    const mine = run.current;
    setBusy(true);
    await wait(500 + jitter(600));
    if (mine !== run.current) return false;
    setMsgs((all) => all.map((m) => (m.me || m.seen ? m : { ...m, seen: true })));
    await wait(300 + jitter(300));
    for (const line of lines) {
      if (mine !== run.current) return false;
      setTyping(true);
      await wait(typeof line === "string" ? Math.min(500 + line.length * 30 + jitter(400), 2400) : 1100);
      if (mine !== run.current) return false;
      setTyping(false);
      push(typeof line === "string" ? { me: true, text: line } : { me: true, receipt: line });
      await wait(350 + jitter(350));
    }
    setBusy(false);
    return mine === run.current;
  }

  async function start() {
    run.current++;
    answers.current = { name: "", services: [], details: "", email: "" };
    setMsgs([]);
    setTyping(false);
    setBusy(false);
    setPicked([]);
    setText("");
    setStep("name");
    await say(["Hey 👋", "Thanks for stopping by", "What's your name?"]);
  }

  function open() {
    dialog.current?.showModal();
    requestAnimationFrame(() => setOn(true));
    if (!msgs.length) start();
  }

  function close() {
    setOn(false);
    setTimeout(() => dialog.current?.close(), 320);
  }

  async function send() {
    setStep("sending");
    const a = answers.current;
    const data = new FormData();
    data.append("access_key", site.web3formsKey);
    data.append("subject", `New chat from ${a.name}`);
    data.append("name", a.name);
    data.append("email", a.email);
    data.append("services", a.services.join(", "));
    data.append("message", a.details);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("not sent");
    } catch {
      await say(["Hmm it didn't go through on my end", `Try again or just email me at ${site.email}`]);
      setStep("failed");
      return;
    }

    const receipt: ReceiptData = {
      no: `AC-${Date.now().toString(36).slice(-5).toUpperCase()}`,
      date: new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()),
      name: a.name,
      services: a.services,
      note: a.details,
    };
    if (!(await say([receipt, `All done ${first(a.name)}`, "I'll get back to you within a day 🙌"]))) return;
    setStep("done");
  }

  async function answer(e?: FormEvent) {
    e?.preventDefault();
    if (busy) return;
    const v = text.trim();

    if (step === "name") {
      if (!v) return;
      push({ me: false, text: v });
      setText("");
      answers.current.name = v;
      if (await say([`Nice to meet you ${first(v)}`, "What can I help you with? Pick as many as you need"]))
        setStep("services");
    } else if (step === "services") {
      if (!picked.length) return;
      push({ me: false, text: picked.join(", ") });
      answers.current.services = picked;
      const reply = picked.includes(HI)
        ? ["Haha hi", "What's on your mind?"]
        : picked.length === 1 && picked[0] === OTHER
          ? ["Sure thing", "What would you like to know?"]
          : ["Nice, I love that kind of work", "Tell me a bit about it. What are you building and when do you need it?"];
      if (await say(reply)) setStep("details");
    } else if (step === "details") {
      if (!v) return;
      detailsId.current = push({ me: false, text: v });
      setText("");
      if (v.length < 10) {
        await say(["Give me a little more than that"]);
        return;
      }
      answers.current.details = v;
      const id = detailsId.current;
      setBusy(true);
      await wait(700 + jitter(400));
      setMsgs((all) => all.map((m) => (m.id === id ? { ...m, react: "❤️", seen: true } : m)));
      const project = !answers.current.services.includes(HI) && answers.current.services.some((x) => x !== OTHER);
      if (await say([project ? "Okay I like this" : "Got you", "What's the best email to reach you on?"]))
        setStep("email");
    } else if (step === "email") {
      if (!v) return;
      push({ me: false, text: v });
      setText("");
      if (!EMAIL.test(v)) {
        await say(["Hmm I think there's a typo in that email", "Mind checking it?"]);
        return;
      }
      answers.current.email = v;
      if (await say(["Perfect, sending this over to my inbox now"])) send();
    }
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      answer();
    }
  }

  function pick(s: string) {
    setPicked((p) => {
      if (s === HI) return p.includes(HI) ? [] : [HI];
      const rest = p.filter((x) => x !== HI);
      return rest.includes(s) ? rest.filter((x) => x !== s) : [...rest, s];
    });
  }

  // the header and composer float over the messages, so the list needs their heights as padding
  useEffect(() => {
    const el = panel.current;
    const head = el?.querySelector<HTMLElement>(".chat-head");
    const foot = el?.querySelector<HTMLElement>(".chat-foot");
    if (!el || !head || !foot) return;
    const ro = new ResizeObserver(() => {
      el.style.setProperty("--head", `${head.offsetHeight}px`);
      el.style.setProperty("--foot", `${foot.offsetHeight}px`);
    });
    ro.observe(head);
    ro.observe(foot);
    return () => ro.disconnect();
  }, []);

  // the phone keyboard slides over the page instead of shrinking it,
  // so fit the chat to the part of the screen that's still visible
  useEffect(() => {
    const el = dialog.current;
    const vv = window.visualViewport;
    if (!on || !el || !vv) return;
    const full = window.innerHeight;
    let last = 0;
    const fit = () => {
      // leave it alone while they're pinch zooming
      if (vv.scale > 1.05) return;
      el.style.setProperty("--view-h", `${vv.height}px`);
      el.style.setProperty("--view-top", `${vv.offsetTop}px`);
      el.toggleAttribute("data-keyboard", full - vv.height > 150);
      if (vv.height !== last) list.current?.scrollTo({ top: list.current.scrollHeight });
      last = vv.height;
    };
    fit();
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
      el.style.removeProperty("--view-h");
      el.style.removeProperty("--view-top");
      el.removeAttribute("data-keyboard");
    };
  }, [on]);

  // keep the newest message in view
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  // focus the box when it's their turn, only with a mouse so phones don't pop the keyboard up early
  useEffect(() => {
    if (on && !typing && matchMedia("(pointer: fine)").matches) field.current?.focus();
  }, [on, typing, step]);

  // stop any reply in progress when the chat goes away
  useEffect(() => () => void run.current++, []);

  const ask = step === "name" || step === "details" || step === "email";

  return (
    <>
      <button type="button" onClick={open} className="chat-open">
        <Icon icon="lucide:message-circle" className="text-lg" />
        Let&rsquo;s talk
      </button>

      <dialog
        ref={dialog}
        className={`chat${on ? " is-on" : ""}`}
        aria-label="Chat with Acetekh"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div ref={panel} className="chat-panel">
          <header className="chat-head">
            <span className="chat-avatar">
              <Image src={site.logo} alt="" width={22} height={21} />
              <i />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="flex items-center gap-1 text-[15px] font-semibold text-[#121216]">
                Acetekh
                <Icon icon="ic:round-verified" className="text-[#1d9bf0]" aria-hidden />
              </span>
              <span className={`text-xs ${typing ? "text-brand" : "text-neutral-500"}`}>
                {typing ? "typing..." : "online"}
              </span>
            </span>
            <button type="button" onClick={close} className="chat-x" aria-label="Close chat">
              <Icon icon="lucide:x" />
            </button>
          </header>

          <div ref={list} className="chat-list" aria-live="polite">
            {msgs.map((m) =>
              m.receipt ? (
                <div key={m.id} className="chat-receipt">
                  <Receipt data={m.receipt} />
                </div>
              ) : (
                <div key={m.id} className={`chat-b ${m.me ? "is-me" : "is-you"}${m.react ? " has-react" : ""}`}>
                  <span className="whitespace-pre-wrap">{m.text}</span>
                  <span className="chat-time">
                    {m.time}
                    {!m.me && <Icon icon="ic:round-done-all" className={`text-sm${m.seen ? " is-seen" : ""}`} />}
                  </span>
                  {m.react && (
                    <span className="chat-react" aria-label={`Reacted ${m.react}`}>
                      {m.react}
                    </span>
                  )}
                </div>
              ),
            )}
            {typing && (
              <div className="chat-b is-me chat-dots" aria-label="typing">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>

          <form className="chat-foot" onSubmit={answer}>
            {step === "services" && (
              <div className="chat-chips">
                {[...services, OTHER, HI].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => pick(s)}
                    aria-pressed={picked.includes(s)}
                    className="chat-chip"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {ask && (
              <div className="chat-bar">
                {step === "details" ? (
                  <textarea
                    ref={field}
                    rows={1}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={onKey}
                    placeholder="Type a message"
                    className="chat-input"
                  />
                ) : (
                  <input
                    ref={field}
                    type={step === "email" ? "email" : "text"}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={step === "email" ? "you@example.com" : "Your name"}
                    autoComplete={step === "email" ? "email" : "name"}
                    className="chat-input"
                  />
                )}
                <button type="submit" disabled={busy || !text.trim()} className="chat-send" aria-label="Send">
                  <Icon icon="lucide:arrow-up" />
                </button>
              </div>
            )}

            {step === "services" && (
              <button type="submit" disabled={busy || !picked.length} className="chat-wide">
                Send
              </button>
            )}
            {step === "sending" && <p className="chat-note">Sending...</p>}
            {step === "failed" && (
              <button type="button" onClick={send} disabled={busy} className="chat-wide">
                Try again
              </button>
            )}
            {step === "done" && (
              <button type="button" onClick={start} className="chat-wide is-quiet">
                Start a new chat
              </button>
            )}
          </form>
        </div>
      </dialog>
    </>
  );
}
