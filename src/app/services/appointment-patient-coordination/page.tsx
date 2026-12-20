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

const SERVICE_ID = "appointment-patient-coordination";

export const metadata = buildMetadata({
  title: "Appointment Patient Coordination for Dental Healthcare",
  description:
    "Keep every operatory and exam room productively booked. Our dedicated Appointment & Patient Coordination specialists in Nepal manage provider schedules, send timely confirmations, fill short-notice cancellations from active waitlists, and coordinate multi-visit treatment plans.",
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
    id: "scheduling-challenge",
    icon: PhoneMissed,
    label: "THE SCHEDULING CHALLENGE",
    title: "Last-Minute Cancellations Leave Chairs Empty",
    description:
      "Unconfirmed appointments, sudden no-shows, and unworked cancellation waitlists silently drain daily chair production—while your in-office front desk is too busy greeting walk-ins to chase down open slots.",
  },
  {
    id: "smileworks-solution",
    icon: BadgeCheck,
    label: "The SmileWorks Solution",
    title: "Proactive Coordination That Protects Daily Production",
    description:
      "Our trained coordinators in Pokhara and Kathmandu work live inside your PMS (Dentrix, Open Dental, Eaglesoft, or eClinicalWorks) to confirm every visit, backfill openings from your waitlist, and keep provider blocks balanced.",
  },
];

const stepCards: ReadonlyArray<InfoCard> = [
  {
    id: "block-rules",
    icon: PhoneMissed,
    label: "PMS & Block Rules",
    title: "Map Your Schedule Templates",
    description:
      "We document each provider's ideal day, procedure durations, and confirmation cadences inside Dentrix, Open Dental, Eaglesoft, or your medical EHR.",
  },
  {
    id: "daily-confirmation",
    icon: BadgeCheck,
    label: "Daily Confirmation & Waitlist",
    title: "Confirm & Backfill Openings",
    description:
      "Every morning and throughout U.S. clinic hours, your coordinator verifies upcoming visits and fills any open chairs from your ASAP waitlist.",
  },
    {
    id: "pair-with-front-desk",
    icon: BadgeCheck,
    label: "Connected Operations",
    title: "Pair with Front Desk & Recall",
    description:
      "Combine Appointment Coordination with Virtual Front Desk, Patient Recall, or Dental Billing & RCM for complete practice support.",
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
const patientServices: ReadonlyArray<Service2> = [
  {
    id: "provider-calendar",
    enabled: true,
    title: "Provider Calendar & Block Scheduling",
    cardTitle: "Provider Calendar & Block Scheduling",
    icon: Headset,
    description:
      "Booking hygiene, restorative, and specialty blocks according to your exact chair-time rules, assistant availability, and production goals.",
  },
  {
    id: "multi-channel-confirmations",
    enabled: true,
    title: "Multi-Channel Confirmations",
    cardTitle: "Multi-Channel Confirmations",
    icon: BriefcaseBusiness,
    description:
      "Helpful responses to questions about office hours, accepted insurance plans, directions, and pre-visit instructions across phone, SMS, and web chat.",
  },
  {
    id: "active-waitlist",
    enabled: true,
    title: "Active Waitlist & Backfill",
    cardTitle: "Active Waitlist & Backfill",
    icon: BriefcaseBusiness,
    description:
      "Maintaining a prioritized ASAP waitlist and contacting ready patients immediately when cancellations occur to keep every chair full.",
  },
  {
    id: "multi-visit-treatment",
    enabled: true,
    title: "Multi-Visit Treatment Sequencing",
    cardTitle: "Multi-Visit Treatment Sequencing",
    icon: BriefcaseBusiness,
    description:
      "Coordinating sequential appointments for crowns, implants, root canals, and specialist referrals with proper lab turnaround buffers.",
  },
  {
    id: "compassionate-rescheduling",
    enabled: true,
    title: "Compassionate Rescheduling",
    cardTitle: "Compassionate Rescheduling",
    icon: BriefcaseBusiness,
    description:
      "Following up promptly with patients who cancel or miss a visit to rebook them quickly before they fall out of active care.",
  },
   {
    id: "pre-visit-readiness",
    enabled: true,
    title: "Pre-Visit Readiness & Referrals",
    cardTitle: "Pre-Visit Readiness & Referrals",
    icon: BriefcaseBusiness,
    description:
      "Verifying that imaging, lab cases, medical clearances, and specialist referral notes are attached to the schedule prior to arrival.",
  },
];
export default function AppointmentPatientCoordinationPage() {
  return (
    <>
      <PageHero
        eyebrow="Scheduling & Chair Utilization"
        title="Appointment Patient Coordination for Dental Healthcare"
        lead="Keep every operatory and exam room productively booked. Our dedicated Appointment & Patient Coordination specialists in Nepal manage provider schedules, send timely confirmations, fill short-notice cancellations from active waitlists, and coordinate multi-visit treatment plans."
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
          title="What Our Patient Coordination Team Delivers"
          lead="Disciplined, patient-friendly scheduling workflows tailored to your providers' chair-time rules, operatory mix, and clinical priorities."/>

        <StaggerGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {patientServices.map((service, index) => (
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
          title="How We Keep Your Schedule Running Smoothly"
          lead="Our Nepal coordination team integrates directly into your practice management software and patient communication tools with clear daily handoffs."/>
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
