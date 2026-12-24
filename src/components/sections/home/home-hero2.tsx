// import Image from "next/image";
// import Link from "next/link";
// import type { CSSProperties } from "react";
// import { ArrowRight, TrendingUp, CalendarCheck, Sparkles } from "lucide-react";
// import { Magnetic } from "@/components/animations/magnetic";
// import { Button } from "@/components/ui/button";
// import { HighlightedText } from "@/components/ui/highlighted-text";
// import { ctas } from "@/config/navigation";
// import { hero } from "@/data/home";

// const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;


// const chips = {
//   growth: { icon: TrendingUp, value: "+38%", label: "Pipeline growth" },
//   booked: { icon: CalendarCheck, value: "24", label: "Meetings booked" },
// };

// export function HomeHero() {
//   return (
//     <section
//       aria-labelledby="hero-heading"
//       className="relative isolate min-h-screen overflow-hidden bg-white"
//     >
//       {/* ── Local keyframes (respect reduced motion) ───────────────── */}
//       <style>{`
//         @keyframes hero-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
//         @keyframes hero-float-slow { 0%,100% { transform: translateY(0) } 50% { transform: translateY(10px) } }
//         @keyframes hero-spin { to { transform: rotate(360deg) } }
//         @keyframes hero-scroll { 0% { transform: translateY(-100%) } 100% { transform: translateY(200%) } }
//         @media (prefers-reduced-motion: reduce) {
//           .hero-anim { animation: none !important }
//         }
//       `}</style>

//       {/* ── Atmosphere: soft mesh glow + fine grid ─────────────────── */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
//         <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
//         <div className="absolute -right-32 top-1/4 h-[40rem] w-[40rem] rounded-full bg-blue/10 blur-3xl" />
//         <div
//           className="absolute inset-0 opacity-[0.35]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgb(0 0 0 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 0 0 / 0.05) 1px, transparent 1px)",
//             backgroundSize: "56px 56px",
//             maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
//             WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
//           }}
//         />
//       </div>

//       <div className="p-4 md:p-10 relative grid min-h-screen items-center gap-10 pt-[calc(var(--header-offset)+2.5rem)] pb-24 md:pt-[calc(var(--header-offset)+3.5rem)] lg:grid-cols-12 lg:gap-6 lg:pb-16">
//         {/* ── LEFT: copy ─────────────────────────────────────────── */}
//         <div className="relative z-10 lg:col-span-6 xl:col-span-6 pl-8">

//           <h1
//             id="hero-heading"
//             className="type-display hero-rise text-blue"
//             style={delay(100)}
//           >
//             <HighlightedText text={hero.heading} tone="lightv2" />
//           </h1>

//           <p className="type-lead font-normal hero-rise mt-7 max-w-xl text-ink" style={delay(200)}>
//             {hero.lead}
//           </p>

//           <div
//             className="hero-rise mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
//             style={delay(300)}
//           >
//             <Magnetic>
//               <Button asChild size="lg" className="w-full bg-primary! text-white sm:w-auto">
//                 <Link href={ctas.consultation.href}>
//                   {ctas.consultation.label}
//                   <ArrowRight
//                     aria-hidden="true"
//                     className="transition-transform duration-300 group-hover/button:translate-x-0.5"
//                   />
//                 </Link>
//               </Button>
//             </Magnetic>
//             <Button asChild size="lg" variant="outline">
//               <Link href={ctas.services.href}>{ctas.services.label}</Link>
//             </Button>
//           </div>

//           {/* Divider rule with accent — gives the left column a finished edge */}
//           <div
//             className="hero-rise mt-12 flex items-center gap-4 text-sm text-ink/60"
//             style={delay(420)}
//           >
//             <span className="h-px w-12 bg-primary" />
//             <span>Trusted by growing teams across industries</span>
//           </div>
//         </div>

//         {/* ── RIGHT: large image stage ───────────────────────────── */}
//         <div className="hero-rise relative lg:col-span-6" style={delay(380)}>
//           <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] sm:max-w-[640px] lg:mr-0 lg:aspect-auto lg:h-[min(85vh,820px)] lg:max-w-none lg:scale-[1.08] lg:origin-bottom">
//             <div
//               aria-hidden="true"
//               className="hero-anim absolute left-1/2 top-[14%] aspect-square w-[88%] -translate-x-1/2 rounded-full border border-dashed border-primary/40"
//               style={{ animation: "hero-spin 40s linear infinite" }}
//             >
//               <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_0_6px] shadow-primary/20" />
//             </div>
//             {/* Inner light ring */}
//             <div
//               aria-hidden="true"
//               className="absolute left-1/2 top-[22%] aspect-square w-[64%] -translate-x-1/2 rounded-full border border-white/30"
//             />

//             {/* The PNG — large, anchored to the bottom, breaks out of the disc */}
//             <Image
//               src="/images/SalesGirl2.png"
//               alt="Smiling sales consultant ready to help grow your business"
//               fill
//               priority
//               sizes="(min-width: 1024px) 52vw, 100vw"
//               className="relative z-10 object-contain object-bottom drop-shadow-[0_30px_40px_rgb(0_0_0/0.25)]"
//             />

//             {/* Floating glass chip — top left */}
//             <div
//               className="hero-anim absolute -left-2 top-[20%] z-20 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-md sm:left-8"
//               style={{ animation: "hero-float 6s ease-in-out infinite" }}
//             >
//               <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
//                 <chips.growth.icon aria-hidden="true" className="size-5" />
//               </span>
//               <div className="leading-tight">
//                 <p className="text-xl font-semibold text-blue">{chips.growth.value}</p>
//                 <p className="text-xs text-ink/70">{chips.growth.label}</p>
//               </div>
//             </div>

//             {/* Floating glass chip — bottom right */}
//             <div
//               className="hero-anim absolute -right-1 bottom-[18%] z-20 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-0"
//               style={{ animation: "hero-float-slow 7s ease-in-out infinite" }}
//             >
//               <span className="grid size-10 place-items-center rounded-xl bg-blue/10 text-blue">
//                 <chips.booked.icon aria-hidden="true" className="size-5" />
//               </span>
//               <div className="leading-tight">
//                 <p className="text-xl font-semibold text-blue">{chips.booked.value}</p>
//                 <p className="text-xs text-ink/70">{chips.booked.label}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Scroll cue ─────────────────────────────────────────────── */}
//       <div
//         aria-hidden="true"
//         className="hero-rise absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-ink/50 md:flex"
//         style={delay(600)}
//       >
//         <span>Scroll</span>
//         <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
//           <span
//             className="hero-anim absolute inset-x-0 top-0 h-1/2 bg-primary"
//             style={{ animation: "hero-scroll 2s ease-in-out infinite" }}
//           />
//         </span>
//       </div>
//     </section>
//   );
// }
import Link from "next/link";
import type { CSSProperties } from "react";
import { Lock, Clock } from "lucide-react";
import { ctas } from "@/config/navigation";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** Put your video in /public/videos/ and update this path. */
const VIDEO_SRC = "/videos/corporateVideo.mp4";

/** Down arrow with a dollar sign (not available as a single lucide icon). */
function CostDownIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M6 2h12v11h4L12 23 2 13h4V2Z" />
      <text x="12" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="white">
        $
      </text>
    </svg>
  );
}

const features = [
  { icon: Lock, label: "HIPAA Compliant" },
  { icon: Clock, label: "Overnight & Extended-Hours" },
  { icon: CostDownIcon, label: "Cost Effective Scale" },
];

const buttonBase =
  "inline-flex h-11 w-full items-center justify-center rounded-md border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a3f6f] sm:w-40";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#d9dadd]"
    >
      {/* ── Background video ───────────────────────────────────────── */}
      <video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* ── Gray → white wash over the video ───────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#9d9ea3]/85 via-[#d4d5d8]/75 to-[#f5f6f6]"
      />

      {/* ── Heading, text, buttons ─────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-5 pt-[calc(var(--header-offset)+2rem)] pb-12 text-center">
        <h1
          id="hero-heading"
          className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-[#2a3f6f] sm:text-5xl lg:text-6xl"
          style={delay(100)}
        >
          BPO from Nepal Built
          <br className="hidden sm:block" /> for US{" "}
          <span className="text-[#7186bb]">Dental Practices</span>
        </h1>

        <p
          className="hero-rise mt-6 max-w-[54rem] text-sm leading-relaxed text-[#2a3f6f] md:text-base"
          style={delay(200)}
        >
          We help your practice run smoothly by taking care of the work behind the scenes, from
          Healthcare RCM and accounting to practice software and digital marketing, so your team
          can focus on patients and growth.
        </p>

        <div
          className="hero-rise mt-8 flex w-full max-w-xs flex-col gap-2 sm:w-auto sm:max-w-none sm:flex-row"
          style={delay(300)}
        >
          <Link
            href={ctas.consultation.href}
            className={`${buttonBase} rounded-sm! border-[#2a3f6f] bg-[#2a3f6f] text-white hover:bg-[#1f3159]`}
          >
            Hire now
          </Link>
          <Link
            href={ctas.services.href}
            className={`${buttonBase} rounded-sm! border-[#2a3f6f] text-[#2a3f6f] hover:bg-[#2a3f6f]/10`}
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* ── Feature chips ──────────────────────────────────────────── */}
      <ul
        className="hero-rise mx-auto grid w-full max-w-[57.5rem] gap-3 px-5 pb-10 md:grid-cols-3 md:gap-9 md:pb-[4.5rem]"
        style={delay(420)}
      >
        {features.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/80 bg-white/40 px-3 text-sm font-medium text-[#2a3f6f] shadow-[inset_0_0_14px_rgb(255_255_255/0.6)] backdrop-blur-md lg:text-base"
          >
            <Icon className="size-5 shrink-0 text-black" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}