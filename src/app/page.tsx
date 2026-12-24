import { ClientsStrip } from "@/components/sections/home/clients-strip";
import { DentalHighlights } from "@/components/sections/home/dental-highlights";
import { GrowthSupport } from "@/components/sections/home/growth-support";
import { HomeFaq } from "@/components/sections/home/home-faq";
import { HomeHero } from "@/components/sections/home/home-hero2";
import { HowItWorks, HowItWorksv2 } from "@/components/sections/home/how-it-works";
import { Outcomes } from "@/components/sections/home/outcomes";
import { QuoteCollage } from "@/components/sections/home/quote-collage";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { SocialProof } from "@/components/sections/home/testimonials";
import { UniqueEdge } from "@/components/sections/home/unique-edge";
import { ValueStrip } from "@/components/sections/home/value-strip";
import { WhySmileWorks } from "@/components/sections/home/why-smileworks";
import { CtaSection } from "@/components/sections/shared/cta-section";
import { homeFaqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SmileWorks Solutions | Dental Virtual Staffing & Practice Support",
  description:
    "Dedicated remote professionals for dental practices — virtual front desk, scheduling, patient recall, billing and insurance coordination, admin and marketing support. Book a free consultation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      {/* <ValueStrip /> */}
      <DentalHighlights/>
      <UniqueEdge/>
      <GrowthSupport/>
      <QuoteCollage/>
      {/* <ServicesGrid /> */}
      {/* <WhySmileWorks /> */}
      <HowItWorksv2 />
      {/* <Outcomes /> */}
      {/* <SocialProof testimonials={testimonials} /> */}
      {/* <ClientsStrip /> */}
      <HomeFaq faqs={homeFaqs} />
      <CtaSection />
    </>
  );
}
