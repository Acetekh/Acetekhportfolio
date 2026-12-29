import Image from "next/image";

/**
 * Chrome hand for the FAQ drop animation (public/image/faq-hand-open.png, transparent PNG, 1410x1792).
 * If the image changes, move `.faq-hand-pinch` in FaqList so it sits in the gap between the
 * thumb and the middle finger.
 */
export default function FaqHand() {
  return (
    <div className="relative aspect-[1410/1792]">
      <Image
        src="/image/faq-hand-open.png"
        alt=""
        width={1410}
        height={1792}
        sizes="(min-width: 1024px) min(48vw, 760px), (min-width: 640px) 52vw, 72vw"
        className="absolute inset-0 w-full h-full select-none"
        draggable={false}
      />
    </div>
  );
}
