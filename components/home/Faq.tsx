import FaqList from "./FaqList";
import FaqPile from "./FaqPile";

export default function Faq() {
  return (
    // faq-light = white background (styles in home.css)
    <section className="faq-light py-24 relative z-10 [clip-path:inset(0_-100vmax)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: headline over the 3D toy pile. The pile answers the questions with objects. */}
          <div className="lg:col-span-6 relative lg:sticky lg:top-12 h-[min(105vw,560px)] lg:h-[min(86svh,780px)]">
            <div className="relative z-10 pointer-events-none">
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">FAQ</span>
              <h2 className="text-4xl leading-tight sm:text-5xl/none font-bold tracking-tight text-white mt-2">
                Frequently <br className="hidden sm:inline" />
                <span className="text-neutral-500">Asked Questions</span>
              </h2>
            </div>
            <FaqPile />
          </div>

          {/* Right: the hand drops the question cards */}
          <FaqList />
        </div>
      </div>
    </section>
  );
}
