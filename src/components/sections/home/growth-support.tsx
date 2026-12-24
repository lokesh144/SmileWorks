import Image from "next/image";
import Link from "next/link";

type Service = {
  title: [string, string?];
  text: string;
  href: string;
  image: string;
  alt: string;
  /** Desktop image position, in design px × --u (full class names so Tailwind can find them) */
  position: string;
};

/* Check the href values against your routes */
const services: Service[] = [
  {
    title: ["Revenue Cycle", "Management"],
    text: "Dedicated first point of contact answering incoming calls, responding to patient enquiries.",
    href: "/services/revenue-cycle-management",
    image: "/images/RevenueCycle.png",
    alt: "Team member with a headset waving during a video call",
    position:
      "min-[900px]:left-[calc(343*var(--u))] min-[900px]:top-[calc(83*var(--u))] min-[900px]:h-[calc(188*var(--u))] min-[900px]:w-[calc(204*var(--u))]",
  },
  {
    title: ["Digital Marketing"],
    text: "Dedicated first point of contact answering incoming calls, responding to patient enquiries.",
    href: "/services/digital-marketing",
    image: "/images/DigitalMarketing.png",
    alt: "Laptop showing a marketing dashboard",
    position:
      "min-[900px]:left-[calc(341*var(--u))] min-[900px]:top-[calc(104*var(--u))] min-[900px]:h-[calc(128*var(--u))] min-[900px]:w-[calc(214*var(--u))]",
  },
  {
    title: ["New Patient", "Communication"],
    text: "Dedicated first point of contact answering incoming calls, responding to patient enquiries.",
    href: "/services/new-patient-communication",
    image: "/images/NewPatient.png",
    alt: "Hands typing on a laptop with charts on screen",
    position:
      "min-[900px]:left-[calc(343*var(--u))] min-[900px]:top-[calc(82*var(--u))] min-[900px]:h-[calc(200*var(--u))] min-[900px]:w-[calc(219*var(--u))]",
  },
  {
    title: ["Accounting"],
    text: "Dedicated first point of contact answering incoming calls, responding to patient enquiries.",
    href: "/services/accounting",
    image: "/images/Accounting.png",
    alt: "Hands filling in a tax form",
    position:
      "min-[900px]:left-[calc(350*var(--u))] min-[900px]:top-[calc(108*var(--u))] min-[900px]:h-[calc(180*var(--u))] min-[900px]:w-[calc(208*var(--u))]",
  },
];

export function GrowthSupport() {
  return (
    <section aria-labelledby="growth-support-heading" className="bg-white px-5 py-16 lg:px-8">
      <div className="@container mx-auto max-w-[1225px]">
        {/* --u is one design pixel; on desktop it scales with the container */}
        <div className="[--u:1px] min-[900px]:[--u:calc(100cqw/1225)]">
          <header className="text-center text-[#2a4070]">
            <h2
              id="growth-support-heading"
              className="text-[length:clamp(32px,calc(50*var(--u)),50px)] font-bold leading-[1.15] tracking-tight"
            >
              Growth Support for Your Practice
            </h2>
            <p className="mx-auto mt-4 max-w-[calc(640*var(--u))] text-[length:max(15px,calc(16*var(--u)))] leading-[1.55] max-[899px]:max-w-xl">
              Everything your front office needs to scale smoothly, specialized dental workflow
              support, U.S. shift alignment, and full office-based accountability.
            </p>
          </header>

          <ul className="mt-12 grid gap-5 min-[900px]:mt-[calc(80*var(--u))] min-[900px]:grid-cols-2 min-[900px]:gap-x-[calc(47*var(--u))] min-[900px]:gap-y-[calc(41*var(--u))]">
            {services.map(({ title, text, href, image, alt, position }) => (
              <li
                key={href}
                className="relative flex flex-col items-start rounded-[22px] bg-[#f8f8f8] px-6 py-8 min-[900px]:h-[calc(329*var(--u))] min-[900px]:overflow-hidden min-[900px]:rounded-[calc(22*var(--u))] min-[900px]:px-[calc(53*var(--u))] min-[900px]:pt-[calc(40*var(--u))]"
              >
                <h3 className="text-[32px] font-bold leading-none tracking-tight text-[#2a4070] min-[900px]:text-[length:calc(34*var(--u))]">
                  <span className="block">{title[0]} </span>
                  {title[1] && <span className="block">{title[1]}</span>}
                </h3>

                <p className="mt-4 max-w-[265px] text-[15px] leading-normal text-[#111] min-[900px]:mt-[calc(14*var(--u))] min-[900px]:max-w-[calc(265*var(--u))] min-[900px]:text-[length:calc(15*var(--u))]">
                  {text}
                </p>

                <Link
                  href={href}
                  aria-label={`View more about ${title.join(" ").trim()}`}
                  className="mt-7 inline-flex h-[41px] w-[174px] items-center justify-center rounded-md bg-[#2a4070] text-sm font-medium text-white transition-colors hover:bg-[#1f3159] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#2a4070] min-[900px]:absolute min-[900px]:bottom-[calc(55*var(--u))] min-[900px]:left-[calc(53*var(--u))] min-[900px]:m-0 min-[900px]:h-[calc(41*var(--u))] min-[900px]:w-[calc(174*var(--u))] min-[900px]:text-[length:calc(14*var(--u))]"
                >
                  View More
                </Link>

                <div
                  className={`relative mt-6 h-[190px] w-full max-w-[260px] self-center min-[900px]:absolute min-[900px]:m-0 min-[900px]:max-w-none ${position}`}
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 900px) 20vw, 260px"
                    className="object-contain object-bottom"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}