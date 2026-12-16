import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import type { Faq } from "@/data/faqs";

export function HomeFaq({ faqs }: { faqs: ReadonlyArray<Faq> }) {
  return (
    <Section tone="paper" id="faq" aria-labelledby="home-faq-heading">
      <div aria-hidden="true" className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-site relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="home-faq-heading"
              title="Frequently Asked [Questions]"
              lead="Clear answers on how our Nepal-based teams support U.S. dental and healthcare practices."
            />

            {/* <Reveal className="surface-dark relative mt-10 overflow-hidden rounded-3xl p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(255_198_41/0.28),transparent)]"
              />
              <span className="relative grid size-11 place-items-center rounded-2xl bg-gold text-ink">
                <MessageCircleQuestion aria-hidden="true" className="size-5" />
              </span>
              <h3 className="type-h3 relative mt-5 text-white">Still have questions?</h3>
              <p className="relative mt-2 leading-relaxed text-copy-on-dark">
                Tell us about your practice and we&apos;ll walk you through how support could work for you.
              </p>
              <Button asChild className="relative mt-6">
                <Link href={ctas.consultation.href}>
                  {ctas.consultation.label}
                  <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-x-0.5" />
                </Link>
              </Button>
            </Reveal> */}
          </div>
        </div>

        <Reveal className="lg:col-span-7">
          <Accordion type="single" collapsible defaultValue="home-faq-0" className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`home-faq-${index}`}
                className="rounded-2xl border border-line bg-white px-5 transition-[border-color,box-shadow] duration-300 last:border-b hover:border-ink/15 data-[state=open]:border-black/70 data-[state=open]:shadow-card sm:px-7"
              >
                <AccordionTrigger className="py-5 text-base sm:text-lg">
                  <span className="flex items-start gap-4">
                    {/* <span aria-hidden="true" className="mt-0.5 font-display text-sm font-bold tabular-nums text-copy">
                      {String(index + 1).padStart(2, "0")}
                    </span> */}
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-9">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}
