import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { PageHero } from "@/components/sections/shared/page-hero";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import { getServiceBySlug, services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

type ServicePageProps = { params: Promise<{ slug: string }> };

/** Slugs that have their own folder in src/app/services/ and must not be generated here. */
const dedicatedPages = new Set(["virtual-front-desk", "appointment-patient-coordination","dental-billing-insurance"]);

export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter((service) => !dedicatedPages.has(service.slug)).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  if (!service) return {};
  return buildMetadata({
    title: service.navTitle,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = getServiceBySlug((await params).slug);
  if (!service) notFound();

  return (
    <PageHero eyebrow="Our services" title={service.title} lead={service.description}>
      <Magnetic>
        <Button asChild size="lg">
          <Link href={`${ctas.consultation.href}?service=${service.id}`}>
            {ctas.consultation.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </Magnetic>
      <Button asChild size="lg" variant="outline">
        <Link href="/services">View all services</Link>
      </Button>
    </PageHero>
  );
}
