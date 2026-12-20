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

const SERVICE_ID = "patient-recall-and-reactivation";

export const metadata = buildMetadata({
  title: "Patient Recall and Reactivation for Dental Healthcare",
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
    label: "THE RETENTION CHALLENGE",
    title: "Dormant Charts Unscheduled Care Go Unnoticed",
    description:
      "Hundreds of established patients slip past their 6-month recare or annual checkup every year. Automated texts alone get ignored—and busy front-desk teams rarely have uninterrupted time to call overdue hygiene and unscheduled treatment lists.",
  },
  {
    id: "smileworks-solution",
    icon: BadgeCheck,
    label: "The SmileWorks Solution",
    title: "Warm, Human Outreach That Reactivates Your Patient Base",
    description:
      "Our Pokhara and Kathmandu specialists audit your unscheduled recare, perio-maintenance, and pending treatment reports daily—combining friendly phone calls, personalized SMS, and email follow-ups to rebook patients directly into your calendar.",
  },
];

const stepCards: ReadonlyArray<InfoCard> = [
  {
    id: "block-rules",
    icon: PhoneMissed,
    label: " PMS Recare Audit",
    title: "Segment Overdue Lists",
    description:
      "We pull overdue hygiene, unscheduled treatment, and inactive patient lists from Dentrix, Open Dental, Eaglesoft, or your EHR and prioritize by clinical urgency.",
  },
  {
    id: "daily-confirmation",
    icon: BadgeCheck,
    label: "Multi-Touch Outreach",
    title: "Call, Text & Rebook",
    description:
      "Specialists in Pokhara and Kathmandu reach out in your clinic's warm voice, answer benefit or scheduling questions, and lock in appointments di rectly.",
  },
    {
    id: "pair-with-front-desk",
    icon: BadgeCheck,
    label: "Connected Operations",
    title: "Pair with Scheduling & RCM",
    description:
      "Combine Patient Recall with Appointment Coordination, Virtual Front Desk, or Dental Billing & RCM for end-to-end growth.",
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
const patientrecallServices: ReadonlyArray<Service2> = [
  {
    id: "hygience-perio-recare",
    enabled: true,
    title: "Hygiene & Perio Recare",
    cardTitle: "Hygiene & Perio Recare",
    icon: Headset,
    description:
      "Systematic outreach for 3-, 4-, and 6-month dental hygiene and periodontal maintenance visits before patients become overdue.",
  },
  {
    id: "dormant-patient-reactivation",
    enabled: true,
    title: "Dormant Patient Reactivation",
    cardTitle: "Dormant Patient Reactivation",
    icon: BriefcaseBusiness,
    description:
      "Segmented outreach to patients who have not visited in 12-24+ months, reconnecting them warmly with your practice.",
  },
  {
    id: "unscheduled-treatment-follow-up",
    enabled: true,
    title: "Unscheduled Treatment Follow-Up",
    cardTitle: "Unscheduled Treatment Follow-Up",
    icon: BriefcaseBusiness,
    description:
      "Friendly check-ins on diagnosed but unscheduled crowns, fillings, or medical follow-ups to answer questions and book care.",
  },
  {
    id: "annual-benefit-reminders",
    enabled: true,
    title: "Annual Benefit Reminders",
    cardTitle: "Annual Benefit Reminders",
    icon: BriefcaseBusiness,
    description:
      "Helping patients use remaining annual dental insurance maximums and HSA/FSA funds before year-end expiration.",
  },
  {
    id: "pms-database-hygiene",
    enabled: true,
    title: "PMS Database Hygiene",
    cardTitle: "PMS Database Hygiene",
    icon: BriefcaseBusiness,
    description:
      "Updating contact records, insurance changes, and patient status notes in your PMS so your recall lists stay accurate.",
  },
   {
    id: "weekly-reactivation-reporting",
    enabled: true,
    title: "Weekly Reactivation Reporting",
    cardTitle: "Weekly Reactivation Reporting",
    icon: BriefcaseBusiness,
    description:
      "Clear tracking of patients contacted, appointments rebooked, and hygiene or treatment production recovered each week.",
  },
];
export default function AppointmentPatientCoordinationPage() {
  return (
    <>
      <PageHero
        eyebrow="Scheduling & Chair Utilization"
        title="Patient Recall and Reactivation for Dental and Healthcare"
        lead="Bring overdue patients back into active care without burdening your front desk. Our dedicated recall specialists in Nepal run systematic hygiene outreach, follow up on unscheduled treatment plans, and reactivate dormant patient charts inside your PMS."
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
          title="What Our Recall & Reactivation Team Delivers"
          lead="Structured, empathetic patient outreach that fills hygiene chairs and helps patients complete recommended care."/>

        <StaggerGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {patientrecallServices.map((service, index) => (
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
          id="recall-integration"
          title="How Our Recall & Reactivation Engine Works"
          lead="We work inside your existing PMS reports and messaging tools to turn dormant patient lists into booked visits"/>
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
