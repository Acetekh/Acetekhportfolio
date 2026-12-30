// Corner brackets for buttons. Put it inside a relative group element.
// offset pushes the corners out, e.g. "-1" gives -top-1 -left-1.
type Props = {
  size?: string;
  color?: string;
  thickness?: "1" | "2";
  offset?: boolean;
  hover?: boolean;
};

export default function Brackets({
  size = "w-2.5 h-2.5",
  color = "border-white/80",
  thickness = "2",
  offset = false,
  hover = true,
}: Props) {
  // full class names so Tailwind picks them up
  const b =
    thickness === "2"
      ? { tl: "border-t-2 border-l-2", tr: "border-t-2 border-r-2", bl: "border-b-2 border-l-2", br: "border-b-2 border-r-2" }
      : { tl: "border-t border-l", tr: "border-t border-r", bl: "border-b border-l", br: "border-b border-r" };
  const base = `absolute ${size} ${color} pointer-events-none transition-transform duration-300`;
  const pos = offset
    ? { tl: "-top-1 -left-1", tr: "-top-1 -right-1", bl: "-bottom-1 -left-1", br: "-bottom-1 -right-1" }
    : { tl: "top-0 left-0", tr: "top-0 right-0", bl: "bottom-0 left-0", br: "bottom-0 right-0" };
  const nudge = hover
    ? {
        tl: "group-hover:-translate-x-0.5 group-hover:-translate-y-0.5",
        tr: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        bl: "group-hover:-translate-x-0.5 group-hover:translate-y-0.5",
        br: "group-hover:translate-x-0.5 group-hover:translate-y-0.5",
      }
    : { tl: "", tr: "", bl: "", br: "" };

  return (
    <>
      <span aria-hidden className={`${base} ${pos.tl} ${b.tl} ${nudge.tl}`} />
      <span aria-hidden className={`${base} ${pos.tr} ${b.tr} ${nudge.tr}`} />
      <span aria-hidden className={`${base} ${pos.bl} ${b.bl} ${nudge.bl}`} />
      <span aria-hidden className={`${base} ${pos.br} ${b.br} ${nudge.br}`} />
    </>
  );
}
