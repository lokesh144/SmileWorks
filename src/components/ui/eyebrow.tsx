import { cn } from "@/lib/utils";

/** Small uppercase label. On light surfaces the text stays charcoal — gold is used only for the dot. */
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
        tone === "dark" ? "text-white" : "text-ink",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-blue shadow-[0_0_0_4px_rgb(59_130_246/0.22)]" />
      {children}
    </p>
  );
}
