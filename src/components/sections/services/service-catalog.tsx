import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Section } from "@/components/layout/container";
import { ServiceCard } from "@/components/sections/services/service-card";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import type { Service } from "@/data/services";

export function ServiceCatalog({ services }: { services: ReadonlyArray<Service> }) {
  return (
    <Section tone="paper" aria-labelledby="service-catalog-heading">
      <div className="container-site">
        <SectionHeading
          id="service-catalog-heading"
          eyebrow="What we offer"
          title="Support for every part of your [practice]."
          lead="Choose focused help in one area or combine services into a team that fits the way your practice works."
        />

        <StaggerGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-2 lg:gap-6">
          {services.map((service, index) => (
            <StaggerItem as="li" key={service.id} className="h-full">
              <ServiceCard service={service} index={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
