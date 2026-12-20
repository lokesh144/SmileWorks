import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders text where [bracketed] words are highlighted.
 * - dark: light secondary text, for primary-colored surfaces.
 * - light: secondary-colored underline, safe at any text size on white.
 * - lightv2: secondary-colored text, for large display headings on white only.
 */
export function HighlightedText({
  text,
  tone = "dark",
}: {
  text: string;
  tone?: "light" | "lightv2" | "dark";
}) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);

  return (
    <>
      {parts.map((part, index) => {
        const match = /^\[(.+)\]$/.exec(part);

        if (!match) return <Fragment key={index}>{part}</Fragment>;

        return (
          <span
            key={index}
            className={cn(
              tone === "dark" && "text-gold-soft",
              tone === "lightv2" && "text-gold",
              tone === "light" &&
                "bg-[linear-gradient(transparent_62%,rgb(113_134_187/0.35)_62%,rgb(113_134_187/0.35)_92%,transparent_92%)] px-0.5"
            )}
          >
            {match[1]}
          </span>
        );
      })}
    </>
  );
}
