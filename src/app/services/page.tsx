import Link from "next/link";
import { headers } from "next/headers";
import { ArrowRight, Info } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { ServiceCatalog } from "@/components/sections/services/service-catalog";
import { ServiceNav } from "@/components/sections/services/service-nav";
import { CtaSection } from "@/components/sections/shared/cta-section";
import { FaqSection } from "@/components/sections/shared/faq-section";
import { JsonLd } from "@/components/sections/shared/json-ld";
import { PageHero } from "@/components/sections/shared/page-hero";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import { servicesFaqs } from "@/data/faqs";
import { serviceScopeNote, services, services2 } from "@/data/services";
import { buildMetadata, servicesJsonLd } from "@/lib/seo";
import { ServiceCatalogv2 } from "@/components/sections/services/service-catalogv2";

export const metadata = buildMetadata({
  title: "Dental Virtual Staffing Services",
  description:
    "Remote front desk, appointment scheduling, patient recall, dental billing and insurance coordination, administrative and payroll assistance, and marketing & IT support for dental practices.",
  path: "/services",
});

export default async function ServicesPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Comprehensive Healthcare Dental BPO Services"
        lead="From answering patient calls and managing hygiene recalls to Healthcare RCM, bookkeeping, and digital growth—our Pokhara and
Kathmandu teams plug directly into your daily operations.">
        <Magnetic>
          <Button asChild size="lg">
            <Link href={ctas.consultation.href}>
              {ctas.consultation.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Magnetic>
        {/* <Button asChild size="lg" variant="outline">
          <Link href={ctas.pricing.href}>{ctas.pricing.label}</Link>
        </Button> */}
      </PageHero>

      {/* <ServiceNav /> */}

      {/* <div className="bg-white">
        <div className="container-site pt-12">
          <p className="flex max-w-3xl gap-3 rounded-2xl border border-gold/50 bg-gold/10 p-5 text-sm leading-relaxed text-ink">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {serviceScopeNote}
          </p>
        </div>
      </div> */}

      <ServiceCatalog services={services} />
      <ServiceCatalogv2 services2={services2} />

      {/* <FaqSection faqs={servicesFaqs} title="Questions about our services" lead="Straight answers about how remote support works with your practice." /> */}

      <CtaSection
        title="Ready to Build Your Custom Practice Support Plan?"
        lead="Tell us which workflows slow your team down, and we will map out a dedicated Nepal-based support plan tailored to your hours and software."
      />

      <JsonLd data={servicesJsonLd(services)} nonce={nonce} />
    </>
  );
}
