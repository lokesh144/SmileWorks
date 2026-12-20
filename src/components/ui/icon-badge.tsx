import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Rounded icon tile. Animates (lift + tilt) when inside a `.group` that is hovered or focused. */
export function IconBadge({
  icon: Icon,
  tone = "lightv2",
  size = "md",
  className,
}: {
  icon: LucideIcon;
  tone?: "light" | "lightv2" | "dark" | "gold" | "blue";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "icon-pop inline-grid shrink-0 place-items-center border",
        size === "sm" && "size-10 rounded-xl [&_svg]:size-[18px]",
        size === "md" && "size-12 rounded-2xl [&_svg]:size-5",
        size === "lg" && "size-14 rounded-2xl [&_svg]:size-6",
        tone === "light" && "border-gold/40 bg-gold/15 text-blue group-hover:bg-gold group-hover:text-ink",
        tone === "lightv2" && "border-blue/20 bg-paper text-blue group-hover:text-white group-hover:bg-blue",
        tone === "dark" && "border-white/15 bg-white/[0.08] text-gold-soft group-hover:bg-gold-soft group-hover:text-ink",
        tone === "gold" && "border-gold bg-gold text-ink",
        tone === "blue" && "border-blue bg-blue text-white",
        className,
      )}
    >
      <Icon strokeWidth={1.75} />
    </span>
  );
}
