/**
 * Progressive blur along the bottom of the screen (the Framer look): content gets softer
 * the closer it gets to the bottom edge. Stacked layers, each blurring more and masked to a
 * narrower band, so the blur ramps up smoothly instead of starting at a hard line. CSS only.
 */
export default function BottomBlur() {
  return (
    <div aria-hidden className="bottom-blur">
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
  );
}
