import Image from "next/image";
import { Building2 } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { clients, clientsSection } from "@/data/clients";

export function ClientsStrip() {
  if (clients.length === 0) return null;

  return (
    <Section tone="white" aria-labelledby="clients-heading">
      <div className="container-site">
        <SectionHeading
          id="clients-heading"
          eyebrow={clientsSection.eyebrow}
          title={clientsSection.title}
          align="center"
        />

        <StaggerGroup as="ul" className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {clients.map((client, index) => (
            <StaggerItem
              as="li"
              key={client.id}
              className={index === clients.length - 1 && clients.length % 2 === 1 ? "col-span-2 sm:col-span-1" : undefined}
            >
              <div className="group flex h-28 items-center justify-center rounded-2xl border border-line bg-paper px-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-ink/15 hover:bg-white hover:shadow-card">
                {client.logo ? (
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={160}
                    height={60}
                    sizes="160px"
                    className="h-auto max-h-14 w-auto max-w-full object-contain opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-copy">
                    <Building2 aria-hidden="true" className="size-5 shrink-0" />
                    {client.name}
                  </span>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
