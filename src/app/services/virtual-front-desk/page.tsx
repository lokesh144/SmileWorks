import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Headset, PhoneMissed, type LucideIcon } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Section } from "@/components/layout/container";
import { PageHero } from "@/components/sections/shared/page-hero";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ServiceCard2 } from "@/components/sections/services/service-card";
import { Service2 } from "@/data/services";
import { SectionHeading } from "@/components/sections/shared/section-heading";

const SERVICE_ID = "virtual-front-desk";

export const metadata = buildMetadata({
  title: "Virtual Front Desk",
  description:
    "Dedicated virtual front desk specialists who answer patient calls, handle web and SMS enquiries and route urgent needs to your team.",
  path: `/services/${SERVICE_ID}`,
});

type InfoCard = {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
};

const infoCards: ReadonlyArray<InfoCard> = [
  {
    id: "front-office-challenge",
    icon: PhoneMissed,
    label: "The Front-Office Challenge",
    title: "Missed Patient Calls Mean Missed Chair Time",
    description:
      "When your in-office receptionists are checking in patients, collecting co-pays, or handling walk-ins, incoming calls go to voicemail—and new patients often call the next dental or medical office on Google instead of waiting.",
  },
  {
    id: "smileworks-solution",
    icon: BadgeCheck,
    label: "The SmileWorks Solution",
    title: "A Friendly, Dedicated Voice Answering Every Call",
    description:
      "Our fluent English-speaking Virtual Front Desk specialists in Pokhara and Kathmandu act as a seamless extension of your practice—answering calls promptly, handling web and SMS enquiries, and routing urgent clinical needs straight to your team.",
  },
];

const stepCards: ReadonlyArray<InfoCard> = [
  {
    id: "script-voip-setup",
    icon: PhoneMissed,
    label: "Script & VoIP Setup",
    title: "Connect Your Phone & PMS",
    description:
      "We align on your greeting script, call-routing rules, and escalation contacts, then connect to your cloud phone and practice software.",
  },
  {
    id: "front-desk-shift",
    icon: BadgeCheck,
    label: "Live Front-Desk Shift",
    title: "Answer, Book & Route",
    description:
      "Dedicated specialists in Pokhara and Kathmandu handle live calls and messages during your chosen US. business or extended hours.",
  },
    {
    id: "pair-with-rcm",
    icon: BadgeCheck,
    label: "Connected Operations",
    title: "Pair with Scheduling & RCM",
    description:
      "Combine Virtual Front Desk with Coordination or Dental Billin & RCM for full-cycle relief.",
  },
];
// const functionCards: ReadonlyArray<Service2> = [
//   {
//     id: "front-office-challenge",
//     icon: PhoneMissed,
//     label: "The Front-Office Challenge",
//     title: "Missed Patient Calls Mean Missed Chair Time",
//     description:
//       "When your in-office receptionists are checking in patients, collecting co-pays, or handling walk-ins, incoming calls go to voicemail—and new patients often call the next dental or medical office on Google instead of waiting.",
//     variant: "challenge",
//   },
//   {
//     id: "smileworks-solution",
//     icon: BadgeCheck,
//     label: "The SmileWorks Solution",
//     title: "A Friendly, Dedicated Voice Answering Every Call",
//     description:
//       "Our fluent English-speaking Virtual Front Desk specialists in Pokhara and Kathmandu act as a seamless extension of your practice—answering calls promptly, handling web and SMS enquiries, and routing urgent clinical needs straight to your team.",
//     variant: "solution",
//   },
// ];

function InfoCardItem({ card }: { card: InfoCard }) {
  const headingId = `${card.id}-heading`;
  const Icon = card.icon;

  return (
    <article
      id={card.id}
      aria-labelledby={headingId}
      className={cn(
        "group card-lift relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 md:p-9",
        "border-line bg-white hover:border-blue/30",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-blue transition-transform duration-500 ease-(--ease-soft) group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className="flex items-center gap-3">
        <Icon aria-hidden="true" className="size-6 shrink-0 text-blue" />
        <span className="font-display text-sm font-bold tracking-wide text-ink uppercase">{card.label}</span>
      </div>

      <h2 id={headingId} className="type-h3 mt-5 text-blue">
        {card.title}
      </h2>
      <p className="mt-5 leading-relaxed text-copy">{card.description}</p>
    </article>
  );
}
const virtualServices: ReadonlyArray<Service2> = [
  {
    id: "software-sop",
    enabled: true,
    title: "Inbound Call Answering",
    cardTitle: "Inbound Call Answering",
    icon: Headset,
    description:
      "Prompt, warm answering in your practice's name so new and returning patients never hit a dead-end voicemail during busy clinic hours.",
  },
  {
    id: "patient-enquiry",
    enabled: true,
    title: "Patient Enquiry Triage",
    cardTitle: "Patient Enquiry Triage",
    icon: BriefcaseBusiness,
    description:
      "Helpful responses to questions about office hours, accepted insurance plans, directions, and pre-visit instructions across phone, SMS, and web chat.",
  },
  {
    id: "message-routing",
    enabled: true,
    title: "Urgent Message Routing",
    cardTitle: "Urgent Message Routing",
    icon: BriefcaseBusiness,
    description:
      "Clear escalation of dental emergencies, post-op questions, and provider callbacks directly to your on-site lead or on-call clinician.",
  },
  {
    id: "patient-intake",
    enabled: true,
    title: "New Patient Intake",
    cardTitle: "New Patient Intake",
    icon: BriefcaseBusiness,
    description:
      "Collecting demographics, insurance details, and digital intake forms ahead of the visit so chairside check-in takes seconds.",
  },
  {
    id: "after-hours-coverage",
    enabled: true,
    title: "Extended & After-Hours Coverage",
    cardTitle: "Extended & After-Hours Coverage",
    icon: BriefcaseBusiness,
    description:
      "Live early-morning, evening, and weekend coverage powered by our Nepal time-zone advantage so patients can reach you when it suits them.",
  },
   {
    id: "daily-call-logs",
    enabled: true,
    title: "Daily Call & Enquiry Logs",
    cardTitle: "Daily Call & Enquiry Logs",
    icon: BriefcaseBusiness,
    description:
      "Structured end-of-shift summaries detailing every call handled, appointment booked, and follow-up item for complete operational visibility.",
  },
];
export default function VirtualFrontDeskPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Virtual Front Desk"
        lead="Our virtual front desk service provides a seamless and efficient way to manage your business communications from anywhere."
      >
        <Magnetic>
          <Button asChild size="lg">
            <Link href={`${ctas.consultation.href}?service=${SERVICE_ID}`}>
              {ctas.consultation.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Magnetic>
        <Button asChild size="lg" variant="outline">
          <Link href="/services">View all services</Link>
        </Button>
      </PageHero>

      <Section tone="paper">
        <StaggerGroup as="ul" className="container-site grid grid-cols-1 gap-6 md:grid-cols-2">
          {infoCards.map((card) => (
            <StaggerItem as="li" key={card.id} className="h-full">
              <InfoCardItem card={card} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

        <Section tone="paper" aria-labelledby="service-catalog-heading">
      <div className="container-site">
        <SectionHeading
          id="service-catalog-heading"
          title="What Our Virtual Front Desk Team Handles"
          lead="Consistent, HIPAA-conscious patient communication tailored to your dental or healthcare practice's tone and protocols."/>

        <StaggerGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {virtualServices.map((service, index) => (
            <StaggerItem as="li" key={service.id} className="h-full">
              <ServiceCard2 service={service} index={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>

 <Section tone="paper">
     <div className="container-site">
     <SectionHeading
          id="front-desk-integration"
          title="How Our Virtual Front Desk Integrates with Your Office"
          lead="We plug directly into your VoIP phone system, dental or medical PMS, and patient messaging tools without disrupting your existing workflow."/>
        <StaggerGroup as="ul" className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stepCards.map((card) => (
            <StaggerItem as="li" key={card.id} className="h-full">
              <InfoCardItem card={card} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
      </Section>

    </>
  );
}
