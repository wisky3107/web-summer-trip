import { linkifyItineraryText } from "@/shared/linkify";

export function LinkedItineraryText({ text }: { text: string }) {
  const parts = linkifyItineraryText(text);

  return (
    <>
      {parts.map((part, index) => {
        if (part.type === "text") {
          return <span key={`t-${index}`}>{part.value}</span>;
        }

        return (
          <a
            key={`r-${part.id}-${index}`}
            href={part.href}
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-900"
          >
            {part.id}
          </a>
        );
      })}
    </>
  );
}
