// Each layer blurs a bit more over a narrower band, so the blur fades in instead of starting at a line
export default function BottomBlur() {
  return (
    <div aria-hidden className="bottom-blur">
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
  );
}
