import { cn } from "@/lib/utils";

/** Small uppercase label. Text stays primary/white for contrast — the secondary color is used only for the dot. */
export function Eyebrow({
  children,
  tone = "lightv2",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "lightv2" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "type-eyebrow inline-flex items-center gap-2.5",
        tone === "dark" ? "text-white" : "text-blue",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-gold shadow-[0_0_0_4px_rgb(113_134_187/0.3)]" />
      {children}
    </p>
  );
}
