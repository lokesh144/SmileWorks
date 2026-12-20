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

const SERVICE_ID = "dental-billing-insurance";

export const metadata = buildMetadata({
  title: "Dental Billing & Insurance Support",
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
    id: "growth-tech-challenge",
    icon: PhoneMissed,
    label: "THE PRACTICE CHALLENGE",
    title: "Unworked Denials & Front-Desk Burnout Slow Cash Flow",
    description:
      "When your in-office coordinators are pulled between ringing phones, check-ins, and insurance portals, eligibility verifications get rushed, claims age past 60 days, and denied procedures quietly sit unappealed.",
  },
  {
    id: "smileworks-solution",
    icon: BadgeCheck,
    label: "The SmileWorks Solution",
    title: "Dedicated Overnight RCM Specialists in Your Software",
    description:
      "Our Pokhara and Kathmandu RCM specialists work overnight U.S. hours directly inside your practice management system-verifying next-day patient benefits, submitting clean claims, resolving denials, and posting payments before your doors open.",
  },
];

const stepCards: ReadonlyArray<InfoCard> = [
  {
    id: "block-rules",
    icon: PhoneMissed,
    label: "Access & SOPs",
    title: "Connect Securely to Your PMS",
    description:
      "We onboard into your existing dental or medical software and payer portals with role-based permissions and documented SOPs.",
  },
  {
    id: "daily-confirmation",
    icon: BadgeCheck,
    label: "Overnight Execution",
    title: "Work Claims While You Rest",
    description:
      "Our Pokhara and Kathmandu RCM specialists verify next-day schedules, submit claims, and resolve aging AR overnight.",
  },
    {
    id: "pair-with-front-desk",
    icon: BadgeCheck,
    label: "Morning Visibility",
    title: "Daily Reporting & Check-Ins",
    description:
      "Wake up to a clear summary of verified patients, claims submitted, EOBs posted, and any items flagged for clinical review.",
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
        "group card-lift relative flex h-full flex-col overflow-hidden rounded-3xl border p-5 md:p-7",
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
const dentalbillingServices: ReadonlyArray<Service2> = [
  {
    id: "hygience-perio-recare",
    enabled: true,
    title: "Insurance Eligibility Checks",
    cardTitle: "Insurance Eligibility Checks",
    icon: Headset,
    description:
      "Full benefit breakdowns, frequency limits, waiting periods, and remaining annual maximums verified 24-48 hours prior to every appointment.",
  },
  {
    id: "dormant-patient-reactivation",
    enabled: true,
    title: "Claim Preparation & Submission",
    cardTitle: "Claim Preparation & Submission",
    icon: BriefcaseBusiness,
    description:
      "Daily review of clinical notes, radiographs, and narratives to submit clean primary and secondary claims without missing attachments.",
  },
  {
    id: "unscheduled-treatment-follow-up",
    enabled: true,
    title: "Claim Follow-up & Aging AR",
    cardTitle: "Claim Follow-up & Aging AR",
    icon: BriefcaseBusiness,
    description:
      "Systematic tracking of 30/60/90+ day insurance aging reports with payer portal checks and phone follow-up to keep reimbursements moving.",
  },
  {
    id: "annual-benefit-reminders",
    enabled: true,
    title: "Denial Resolution & Appeals",
    cardTitle: "Denial Resolution & Appeals",
    icon: BriefcaseBusiness,
    description:
      "Root-cause review of rejected or denied claims, corrected resubmissions, and structured appeal packets with supporting documentation.",
  },
  {
    id: "pms-database-hygiene",
    enabled: true,
    title: "ERA & EOB Payment Posting",
    cardTitle: "ERA & EOB Payment Posting",
    icon: BriefcaseBusiness,
    description:
      "Accurate line-item posting of insurance checks, EFTs, and contractual write-offs reconciled against daily bank deposits.",
  },
   {
    id: "weekly-reactivation-reporting",
    enabled: true,
    title: "Patient Account Administration",
    cardTitle: "Patient Account Administration",
    icon: BriefcaseBusiness,
    description:
      "Clean patient ledger maintenance, statement preparation, balance inquiries, and coordination with your front desk on payment plans.",
  },
];
export default function DentalBillingInsurancePage() {
  return (
    <>
      <PageHero
        eyebrow="Healthcare Revenue Cycle Management"
        title="Dental Billing, Insurance & Healthcare RCM Services"
        lead="End-to-end Healthcare Revenue Cycle Management (RCM) from Pokhara and Kathmandu: insurance eligibility checks, clean claim submission, aging AR follow-up, denial resolution, payment posting, and patient account administration.">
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
          title="Key Deliverables Included in Our RCM Support"
          lead="Every stage of your dental and healthcare revenue cycle is tracked with clear SOPs and daily audit logs."/>

        <StaggerGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {dentalbillingServices.map((service, index) => (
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
          title="How We Integrate Into Your RCM Workflow"
          lead="We adapt to your practice management software, clearinghouse, and fee schedules in three clear steps."/>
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
