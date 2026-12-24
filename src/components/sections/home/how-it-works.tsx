import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProcessTimeline } from "@/components/animations/process-timeline";
import { Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import { howItWorks } from "@/data/home";

export function HowItWorks() {
  return (
    <Section tone="dark" aria-labelledby="how-heading" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-site relative">
        <SectionHeading
          id="how-heading"
          tone="dark"
          align="center"
          eyebrow="How it works"
          title="Getting started is [simple]."
          lead="From your initial discovery call to daily overnight execution in Pokhara and Kathmandu, onboarding is structured around your practice software and schedule."
        />
        <ProcessTimeline steps={howItWorks} tone="dark" className="mt-16 md:mt-20" />
        {/* <div className="mt-16 flex justify-center">
          <Button asChild variant="outline-light">
            <Link href={ctas.pricing.href}>
              {ctas.pricing.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div> */}
      </div>
    </Section>
  );
}

import Image from "next/image";

/** Put these files in /public and update the paths. */
const VIDEO_SRC = "/videos/how-it-works.mp4";
const TALL_IMAGE = "/images/GettingStarted2.png";
const SMALL_IMAGE = "/images/GettingStarted1.png";

export function HowItWorksv2() {
  return (
    <Section aria-labelledby="how-heading" className="overflow-hidden bg-[#f8f8f8]">
      <div className="container-site relative">
        <SectionHeading
          id="how-heading"
          align="center"
          title="Getting started is simple."
          lead="From your initial discovery call to daily overnight execution in Nepal, onboarding is structured around your practice software and schedule."
        />

        <div className="mx-auto mt-14 max-w-[1000px]">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-6">
            {/* ── Left: steps ──────────────────────────────────── */}
            <ProcessTimeline steps={howItWorks} marker="dot" className="lg:pt-6" />

            {/* ── Right: video with two overlapping photos ─────── */}
            <div className="relative mx-auto aspect-[433/518] w-full max-w-[500px] self-start">
              <div className="absolute inset-x-0 bottom-0 top-[25.1%] overflow-hidden bg-[#0b0b17]">
                <video
                  aria-hidden="true"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover motion-reduce:hidden"
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                </video>
              </div>

              <div className="absolute left-[13.9%] top-0 h-[50.6%] w-[40.4%]">
                <Image
                  src={TALL_IMAGE}
                  alt="Team working together around a meeting table"
                  fill
                  sizes="(min-width: 1024px) 200px, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute left-[54.7%] top-0 h-[24.9%] w-[30%]">
                <Image
                  src={SMALL_IMAGE}
                  alt="Colleagues reviewing work on a laptop"
                  fill
                  sizes="(min-width: 1024px) 150px, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* ── Buttons ──────────────────────────────────────── */}
          <div className="mt-16 grid gap-4 sm:grid-cols-[414fr_439fr]">
            <Button asChild size="lg" className="h-[54px] w-full rounded-md bg-[#2a4070]! text-white">
              <Link href={ctas.consultation.href}>Book a Consultation Now</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-[54px] w-full rounded-md border-[#2a4070]! bg-transparent text-[#2a4070]"
            >
              <Link href={ctas.services.href}>View all Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}