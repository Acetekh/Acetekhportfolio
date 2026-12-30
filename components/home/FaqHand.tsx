import Image from "next/image";

// If this image changes, move .faq-hand-pinch in FaqList to the gap between thumb and middle finger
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
