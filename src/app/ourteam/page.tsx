import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { CtaSection } from "@/components/sections/shared/cta-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { TeamGrid } from "@/components/sections/team/team-grid";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import { teamPage } from "@/data/team";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Team",
  description:
    "Meet the SmileWorks Solutions team — dedicated remote professionals who support dental practices with care, clarity and consistency.",
  path: "/ourteam",
});

export default function OurTeamPage() {
  return (
    <>
      <PageHero eyebrow={teamPage.eyebrow} title={teamPage.title} lead={teamPage.lead}>
        <Magnetic>
          <Button asChild size="lg">
            <Link href={ctas.consultation.href}>
              {ctas.consultation.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Magnetic>
        <Button asChild size="lg" variant="outline-light">
          <Link href={ctas.about.href}>{ctas.about.label}</Link>
        </Button>
      </PageHero>

      <TeamGrid />

      <CtaSection
        eyebrow="Work with us"
        title="Ready to add dependable [support] to your practice?"
        lead="Book a free consultation. Tell us where your team needs help and we'll recommend a practical next step."
        secondary={ctas.about}
      />
    </>
  );
}
