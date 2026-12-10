import { Fragment } from "react";

/** Content text with two light markers: `code` and **bold**. Keeps markup out of the content files. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
        if (part.startsWith("**"))
          return (
            <b key={i} className="font-medium text-fg">
              {part.slice(2, -2)}
            </b>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
