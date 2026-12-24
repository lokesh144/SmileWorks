"use client";

import Image from "next/image";
import { useState } from "react";
import { m, useReducedMotion, type Variants } from "motion/react";

/* Both layouts were measured on an 861 × 779 design frame */
const FRAME_W = 861;
const FRAME_H = 779;

const box = (x: number, y: number, w: number, h: number) => ({
  left: `${(x / FRAME_W) * 100}%`,
  top: `${(y / FRAME_H) * 100}%`,
  width: `${(w / FRAME_W) * 100}%`,
  height: `${(h / FRAME_H) * 100}%`,
});

/** Use the ORIGINAL COLOUR images: the animation turns them grayscale. */
const images = [
  { src: "/images/collage/Image1.png", alt: "Architecture team portrait poster", z: "z-10", from: box(0, 55, 331, 423), to: box(0, 0, 198, 244) },
  { src: "/images/collage/Image2.png", alt: "Colleagues meeting on office chairs", z: "z-20", from: box(226, 0, 338, 424), to: box(0, 255, 198, 247) },
  { src: "/images/collage/Image3.png", alt: "Team in discussion at an open studio", z: "z-30", from: box(119, 398, 332, 414), to: box(0, 521, 198, 246) },
  { src: "/images/collage/Image4.png", alt: "Group portrait of a team", z: "z-20", from: box(584, 55, 275, 344), to: box(587, 0, 274, 342) },
  { src: "/images/collage/Image5.png", alt: "Team working around a meeting table", z: "z-30", from: box(486, 377, 247, 371), to: box(587, 354, 274, 413) },
];

const QUOTE =
  "Our vision revolves around our clients’ needs. We answer emails, we pick up the phone, we get to know you and bring you into our world completely because we know that when we understand who you are and what you need, it moves us to feel personally invested in you and your success.";

const background = "bg-gradient-to-br from-[#2a4070] via-[#2c4475] to-[#4568b5]";

export function QuoteCollage() {
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(false);

  /* Animation speed in seconds: higher is slower */
  const MOVE_IN = 2.6;
  const MOVE_BACK = 2;

  /* Gentle start and finish */
  const ease: [number, number, number, number] = [0.65, 0, 0.35, 1];
  const timing = (duration: number, delay = 0) =>
    reduceMotion ? { duration: 0 } : { duration, delay, ease };

  const backgroundVariants: Variants = {
    scattered: { opacity: 0, transition: timing(MOVE_BACK) },
    assembled: { opacity: 1, transition: timing(MOVE_IN) },
  };

  const quoteVariants: Variants = {
    scattered: { opacity: 0, y: 24, transition: timing(0.5) },
    assembled: { opacity: 1, y: 0, transition: timing(1.2, MOVE_IN * 0.6) },
  };

  return (
    <section aria-label="Our vision" className="overflow-x-clip bg-white px-5 py-16">
      {/* ── Tablet and desktop: animated ───────────────────────── */}
      {/* The hover area stays still while the images move inside it.
          The bottom padding covers the image that hangs below the frame. */}
      <div
        className="mx-auto hidden w-full max-w-[1000px] pb-[4%] md:block"
        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
        onClick={() => {
          /* Touch screens have no hover, so a tap toggles instead */
          if (window.matchMedia("(hover: none)").matches) setActive((value) => !value);
        }}
      >
        <m.div
          className="@container relative aspect-[861/779] w-full"
          initial="scattered"
          animate={active ? "assembled" : "scattered"}
        >
          <m.div aria-hidden="true" variants={backgroundVariants} className={`absolute inset-0 ${background}`} />

          {images.map(({ src, alt, z, from, to }) => (
            <m.div
              key={src}
              className={`absolute overflow-hidden ${z}`}
              variants={{
                scattered: { ...from, filter: "grayscale(0)", transition: timing(MOVE_BACK) },
                assembled: { ...to, filter: "grayscale(1)", transition: timing(MOVE_IN) },
              }}
            >
              <Image src={src} alt={alt} fill sizes="400px" className="object-cover" />
            </m.div>
          ))}

          <m.figure
            variants={quoteVariants}
            className="absolute left-[29.5%] top-[9%] w-[34%] text-center text-white"
          >
            <span aria-hidden="true" className="block h-[9cqw] text-left font-serif text-[16cqw] font-bold leading-none">
              “
            </span>
            <blockquote className="mt-[1cqw] text-[2.7cqw] leading-[1.3]">{QUOTE}</blockquote>
          </m.figure>
        </m.div>
      </div>

      {/* ── Mobile: the finished layout, stacked ───────────────── */}
      <div className={`p-4 md:hidden ${background}`}>
        <figure className="py-6 text-center text-white">
          <blockquote className="text-lg leading-relaxed">“{QUOTE}”</blockquote>
        </figure>
        <div className="grid grid-cols-2 gap-3">
          {images.map(({ src, alt }) => (
            <div key={src} className="relative aspect-[4/5] grayscale last:col-span-2">
              <Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 1px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}