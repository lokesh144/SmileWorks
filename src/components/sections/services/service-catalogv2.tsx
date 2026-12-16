import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Section } from "@/components/layout/container";
import { ServiceCard, ServiceCard2 } from "@/components/sections/services/service-card";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import type { Service, Service2 } from "@/data/services";

export function ServiceCatalogv2({ services2 }: { services2: ReadonlyArray<Service2> }) {
  return (
    <Section tone="paper" aria-labelledby="service-catalog-heading">
      <div className="container-site">
        <SectionHeading
          id="service-catalog-heading"
          title="Built to Plug Into Your Practice Workflows"
          lead="Whether you need one dedicated specialist or a cross-functional pod covering RCM, front desk,
and marketing, our Pokhara and Kathmandu hubs align with your systems."/>

        <StaggerGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {services2.map((service, index) => (
            <StaggerItem as="li" key={service.id} className="h-full">
              <ServiceCard2 service={service} index={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
