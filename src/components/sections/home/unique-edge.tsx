import type { ReactNode } from "react";
import { AlarmClock, Languages } from "lucide-react";

const solid = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
);

const UsersIcon = solid(
  <>
    <circle cx="8" cy="8" r="4" />
    <circle cx="17" cy="7.5" r="4" />
    <path d="M1 20c0-4 3-6.5 7-6.5s7 2.500 7 6.500v1H1v-1Z" />
    <path d="M14.500 13.300c.8-.3 1.600-.5 2.500-.5 3.600 0 6 2.300 6 5.700V20h-6.500c0-2.800-.7-5-2-6.700Z" />
  </>,
);

const CapIcon = solid(
  <>
    <path d="M12 3 0 9l12 6 9.500-4.750V17H23V9L12 3Z" />
    <path d="M5 13.500V17c1.700 2 4.200 3 7 3s5.300-1 7-3v-3.500L12 17l-7-3.500Z" />
  </>,
);

const BuildingIcon = solid(
  <path
    fillRule="evenodd"
    d="M5 2h14a2 2 0 0 1 2 2v15h1.500v3h-21v-3H3V4a2 2 0 0 1 2-2Zm1 4v6h2.500V6H6Zm4.750 0v6h2.500V6h-2.500Zm4.750 0v6H18V6h-2.500ZM9 19h6c0-2-1.300-3.500-3-3.500S9 17 9 19Z"
  />,
);

const TermsIcon = solid(
  <>
    <path
      fillRule="evenodd"
      d="M3 2h15v7l-7 7v6H3V2Zm3 4v1.800h9V6H6Zm0 4v1.800h8V10H6Zm0 7.500V19h3.500v-1.500H6Z"
    />
    <path d="m13 18.500 7-7 2.500 2.500-7 7H13v-2.500Z" />
  </>,
);

type Card = {
  title: string;
  text: string;
  icon: ReactNode;
  /* Full class names are written out so Tailwind can find them */
  position: string;
  iconSize: string;
  titleSize: string;
  textSize: string;
  raised?: boolean;
};

/* Order matters for the mobile layout */
const cards: Card[] = [
  {
    title: "Trained Specialists",
    text: "Dental & Healthcare Workflow",
    icon: UsersIcon,
    position: "min-[900px]:col-start-1 min-[900px]:row-start-1 min-[900px]:row-span-2",
    iconSize: "[&_svg]:size-[calc(28*var(--u))]",
    titleSize: "text-[length:max(15px,calc(17*var(--u)))]",
    textSize: "text-[length:max(12px,calc(11*var(--u)))]",
  },
  {
    title: "U.S Ready English",
    text: "Clear Phone, Chat & Chart notes",
    icon: <Languages strokeWidth={2.75} aria-hidden="true" />,
    position: "min-[900px]:col-start-2 min-[900px]:col-span-2 min-[900px]:row-start-1",
    iconSize: "[&_svg]:size-[calc(28*var(--u))]",
    titleSize: "text-[length:max(15px,calc(19*var(--u)))]",
    textSize: "text-[length:max(12px,calc(12*var(--u)))]",
  },
  {
    title: "University Educated",
    text: "Well educated staff",
    icon: CapIcon,
    position: "min-[900px]:col-start-4 min-[900px]:row-start-1",
    iconSize: "[&_svg]:size-[calc(26*var(--u))]",
    titleSize: "text-[length:max(15px,calc(18*var(--u)))]",
    textSize: "text-[length:max(12px,calc(11*var(--u)))]",
    raised: true,
  },
  {
    title: "Flexible Terms",
    text: "Month to month or scalable pods.",
    icon: TermsIcon,
    position: "min-[900px]:col-start-1 min-[900px]:row-start-3",
    iconSize: "[&_svg]:size-[calc(19*var(--u))]",
    titleSize: "text-[length:max(15px,calc(13*var(--u)))]",
    textSize: "text-[length:max(12px,calc(9*var(--u)))]",
  },
  {
    title: "U.S Shift Aligned",
    text: "Coverage during clinic hours",
    icon: <AlarmClock strokeWidth={2.25} aria-hidden="true" />,
    position: "min-[900px]:col-start-2 min-[900px]:row-start-2 min-[900px]:row-span-2",
    iconSize: "[&_svg]:size-[calc(18*var(--u))]",
    titleSize: "text-[length:max(15px,calc(13*var(--u)))]",
    textSize: "text-[length:max(12px,calc(9*var(--u)))]",
  },
  {
    title: "Office Based",
    text: "Onsite team members",
    icon: BuildingIcon,
    position:
      "min-[900px]:col-start-3 min-[900px]:col-span-2 min-[900px]:row-start-2 min-[900px]:row-span-2",
    iconSize: "[&_svg]:size-[calc(24*var(--u))]",
    titleSize: "text-[length:max(15px,calc(17*var(--u)))]",
    textSize: "text-[length:max(12px,calc(11*var(--u)))]",
  },
];

export function UniqueEdge() {
  return (
    <section aria-labelledby="unique-edge-heading" className="bg-white px-5 py-16 lg:px-8">
      <div className="@container mx-auto max-w-[1120px]">
        {/* --u is one design pixel; on desktop it scales with the container */}
        <div className="[--u:1px] min-[900px]:[--u:calc(100cqw/932)]">
          <header className="text-center text-[#2a4070]">
            <h2
              id="unique-edge-heading"
              className="text-[length:calc(44*var(--u))] font-bold leading-[1.15] tracking-tight"
            >
              Our Unique Edge
            </h2>
            <p className="mx-auto mt-3 max-w-[calc(580*var(--u))] text-[length:calc(15*var(--u))] leading-[1.55]">
              Everything your front office needs to scale smoothly: specialized dental workflow
              support, U.S. shift alignment, and full office-based accountability.
            </p>
          </header>

          <ul className="mt-[calc(80*var(--u))] grid gap-3 min-[560px]:grid-cols-2 min-[900px]:grid-cols-[294fr_247fr_73fr_288fr] min-[900px]:grid-rows-[calc(191*var(--u))_calc(23*var(--u))_calc(149*var(--u))] min-[900px]:gap-[calc(11*var(--u))]">
            {cards.map(({ title, text, icon, position, iconSize, titleSize, textSize, raised }) => (
              <li
                key={title}
                className={`flex min-h-[170px] flex-col items-center justify-center rounded-[calc(14*var(--u))] bg-[#2a4070] p-[calc(16*var(--u))] text-center text-white min-[900px]:min-h-0 ${position} ${
                  raised ? "shadow-[0_2px_12px_rgb(0_0_0/0.22)]" : ""
                }`}
              >
                <span className={iconSize}>{icon}</span>
                <h3 className={`mt-[calc(10*var(--u))] font-bold leading-[1.3] ${titleSize}`}>
                  {title}
                </h3>
                <p className={`mt-[calc(6*var(--u))] leading-[1.4] text-[#b9c8f0] ${textSize}`}>
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}