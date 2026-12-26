import type { Metadata } from "next";
import SuccessCard from "@/components/misc/SuccessCard";

export const metadata: Metadata = {
  title: "Message Sent",
};

/** Web3Forms redirect target after the contact form is sent. */
export default function SuccessPage() {
  return (
    <div className="bg-[#050507] text-neutral-200 font-sans min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <SuccessCard />
    </div>
  );
}
