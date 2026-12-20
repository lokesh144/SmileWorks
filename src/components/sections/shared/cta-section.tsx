import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { Reveal } from "@/components/animations/reveal";
import { BrandMotif } from "@/components/sections/shared/brand-motif";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HighlightedText } from "@/components/ui/highlighted-text";
import { ctas } from "@/config/navigation";

type Action = { label: string; href: string };

/** Light, blue-accented closing call-to-action band used at the end of every page. */
export function CtaSection({
  title = "Ready to Focus on Your Patients While We Handle the Rest?",
  lead = "Schedule a consultation with SmileWorks Solutions today and discover how our Nepal-based teams can support your U.S. practice.",
  primary = ctas.consultation,
  secondary,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  primary?: Action;
  secondary?: Action;
}) {
  return (
    <section aria-labelledby="cta-heading" className="bg-paper px-3 py-3 sm:px-4 sm:py-4">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-blue/15 bg-white text-ink md:rounded-[36px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-blue/[0.07] via-white to-blue/[0.04]">
          <div className="bg-grid-light absolute inset-0" />
          <div className="absolute -bottom-1/2 left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(113_134_187/0.24),transparent)]" />
          <BrandMotif tone="blue" className="absolute -top-24 -left-24 hidden w-[420px] text-blue md:block" />
        </div>
        <Reveal className="container-site flex flex-col items-center py-20 text-center md:py-28">
          {/* <Eyebrow tone="dark">{eyebrow}</Eyebrow> */}
          <h2 id="cta-heading" className="type-h2 mt-6 max-w-3xl text-blue">
            <HighlightedText text={title} tone="light" />
          </h2>
          <p className="type-lead mt-5 max-w-2xl text-copy">{lead}</p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Magnetic>
              <Button asChild size="lg">
                <Link href={primary.href}>
                  {primary.label}
                  <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-x-0.5" />
                </Link>
              </Button>
            </Magnetic>
            {secondary && (
              <Button asChild size="lg" variant="outline">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
