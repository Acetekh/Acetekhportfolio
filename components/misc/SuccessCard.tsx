"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";

const REDIRECT_SECONDS = 5;
const HOME = "/home";

const cardBracket = "absolute w-3 h-3 border-brand-tint";

type Dispatch = { id: number; timestamp: string };

/** "Message Received" card: random dispatch id, timestamp, 5s auto-redirect home. */
export default function SuccessCard() {
  const router = useRouter();
  const [dispatch, setDispatch] = useState<Dispatch | null>(null);
  const [timeLeft, setTimeLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    // Random/time values are produced in the browser, never during prerender.
    let left = REDIRECT_SECONDS;
    const start = setTimeout(() => {
      setDispatch({
        id: Math.floor(1000 + Math.random() * 9000),
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
      });
      setTimeLeft(left);
    }, 0);
    const countdown = setInterval(() => {
      left--;
      setTimeLeft(left);
      if (left <= 0) {
        clearInterval(countdown);
        router.push(HOME);
      }
    }, 1000);
    return () => {
      clearTimeout(start);
      clearInterval(countdown);
    };
  }, [router]);

  return (
    <div className="max-w-md w-full bg-[#0b0b0f] border border-white/10 p-8 sm:p-10 relative shadow-2xl z-10">
      <span className={`${cardBracket} -top-1 -left-1 border-t-2 border-l-2`} />
      <span className={`${cardBracket} -top-1 -right-1 border-t-2 border-r-2`} />
      <span className={`${cardBracket} -bottom-1 -left-1 border-b-2 border-l-2`} />
      <span className={`${cardBracket} -bottom-1 -right-1 border-b-2 border-r-2`} />

      {/* Header Meta (Dynamic Dispatch ID) */}
      <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500 uppercase tracking-widest border-b border-neutral-800 pb-4 mb-6">
        <span>SYS_DISPATCH // {dispatch ? `#${dispatch.id}` : "--"}</span>
        <span className="text-brand-tint">STATUS: CONFIRMED</span>
      </div>

      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-extrabold text-white tracking-tight uppercase">Message Received.</h1>
        <p className="text-xs font-mono text-neutral-400 leading-relaxed">
          [SUCCESS] Message delivered. Direct response pending. Check back soon.
        </p>
      </div>

      {/* Terminal Status Bar */}
      <div className="bg-black/60 border border-neutral-800 p-3 mb-8 font-mono text-[11px] text-neutral-400 space-y-1">
        <div className="flex justify-between">
          <span>PACKET_STATE:</span>
          <span className="text-emerald-400">DELIVERED</span>
        </div>
        <div className="flex justify-between">
          <span>RECIPIENT:</span>
          <span className="text-white">ACETEKH</span>
        </div>
        <div className="flex justify-between">
          <span>TIME_STAMP:</span>
          <span className="text-neutral-300">{dispatch?.timestamp ?? "--:--:--"}</span>
        </div>
        <div className="flex justify-between pt-1 border-t border-neutral-900">
          <span>AUTO_REDIRECT:</span>
          <span className="text-brand-tint">IN {timeLeft}s</span>
        </div>
      </div>

      <Link
        href={HOME}
        className="w-full relative group inline-flex items-center justify-center px-6 py-4 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 transition-all duration-300"
      >
        <Brackets size="w-2 h-2" color="border-white" hover={false} />
        <Icon
          icon="lucide:arrow-left"
          className="text-brand-tint mr-2 text-base group-hover:-translate-x-1 transition-transform duration-300"
        />
        <span className="text-white text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase">Return Home</span>
      </Link>
    </div>
  );
}
