import type { ListItem, Rich as RichText } from "@/content/case-studies/types";

/** Renders `**bold**` spans as <strong className="text-white">; the rest verbatim */
export function Rich({ text }: { text: RichText }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="text-white">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** "<strong>Lead:</strong> rest of the line" */
export function LeadText({ item, leadClassName = "text-white" }: { item: ListItem; leadClassName?: string }) {
  return (
    <>
      {item.lead !== undefined && (
        <>
          <strong className={leadClassName}>{item.lead}</strong>{" "}
        </>
      )}
      <Rich text={item.text} />
    </>
  );
}
