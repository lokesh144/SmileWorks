import Image from "next/image";
import { Star } from "lucide-react";

/** Transparent PNGs in /public/images, cropped tight to the subject. */
const AGENT_SRC = "/images/Middle.png";
const PHONE_SRC = "/images/phone-hand.png";

/*
 * Every size is (design px × --u), so the whole layout scales together.
 * Tune the hover with --zoom, --girl-zoom and --drop.
 */
const css = `
.dh-wrap { container-type: inline-size; max-width: 1360px; margin-inline: auto; }

/* Mobile and tablet: stacked */
.dh-row {
  --u: 1px;
  --zoom: 1.17;
  --girl-zoom: 1.1;
  --drop: 32;
  display: grid;
  gap: 20px;
  max-width: 524px;
  margin-inline: auto;
  padding-block: 40px;
}
.dh-side, .dh-card { position: relative; }
.dh-side {
  height: 239px;
  overflow: hidden;
  border-radius: 20px;
  background: #f4f3f2;
  padding: 20px 18px 0;
}
.dh-title { font-size: calc(32 * var(--u)); font-weight: 700; line-height: 1; letter-spacing: -0.025em; color: #111; }
.dh-text { margin-top: calc(12 * var(--u)); font-size: calc(15 * var(--u)); line-height: 1.35; color: #2a3f6f; }
.dh-slot { margin-top: 36px; }
.dh-card { min-height: calc(292 * var(--u)); border-radius: calc(18 * var(--u)); background: #2a4070; color: #fff; }
.dh-girl {
  position: absolute;
  pointer-events: none;
  right: 8px;
  top: -56px;
  width: 110px;
  height: 180px;
  -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent);
  mask-image: linear-gradient(to bottom, black 70%, transparent);
}
.dh-content { position: relative; padding: calc(16 * var(--u)); padding-bottom: calc(36 * var(--u)); }
.dh-stars { display: flex; gap: calc(4 * var(--u)); }
.dh-star { width: calc(16 * var(--u)); height: calc(16 * var(--u)); fill: #ffd45e; color: #ffd45e; }
.dh-rating { margin-top: calc(6 * var(--u)); font-size: calc(13 * var(--u)); }
.dh-heading { margin-top: calc(60 * var(--u)); font-size: calc(30 * var(--u)); font-weight: 700; line-height: 1.25; letter-spacing: -0.025em; }
.dh-services { margin-top: calc(20 * var(--u)); font-size: calc(15 * var(--u)); line-height: 1.6; }
.dh-chart { position: absolute; left: calc(20 * var(--u)); bottom: calc(16 * var(--u)); width: calc(100% - 40 * var(--u)); height: calc(96 * var(--u)); }
.dh-phone { position: absolute; bottom: 0; left: 50%; translate: -50% 0; width: calc(100 * var(--u)); height: calc(126 * var(--u)); }

@media (min-width: 640px) {
  .dh-slot { margin-top: 80px; }
  .dh-girl { right: 26px; top: -73px; width: 200px; height: 315px; }
}

/* Desktop: three across */
@media (min-width: 900px) {
  .dh-row {
    --u: calc(100cqw / 1094);
    grid-template-columns: 266fr 524fr 266fr;
    align-items: center;
    gap: calc(19 * var(--u));
    max-width: none;
    padding-block: calc(120 * var(--u)) calc(80 * var(--u));
  }
  .dh-side { z-index: 20; height: calc(239 * var(--u)); border-radius: calc(20 * var(--u)); padding: calc(20 * var(--u)) calc(18 * var(--u)) 0; }
  .dh-slot { position: relative; z-index: 10; margin-top: 0; }
  .dh-girl {
    right: calc(26 * var(--u));
    top: calc(-73 * var(--u));
    width: calc(200 * var(--u));
    height: calc(315 * var(--u));
    transform-origin: 50% 100%;
  }
  .dh-card { transform-origin: left center; }
  .dh-side, .dh-card, .dh-girl {
    transition: scale 900ms cubic-bezier(0.22, 1, 0.36, 1), translate 900ms cubic-bezier(0.22, 1, 0.36, 1);
  }
}

/* The slot itself never moves, so the hover does not flicker */
@media (min-width: 900px) and (hover: hover) {
  .dh-row:has(.dh-slot:hover) .dh-side { translate: 0 calc(var(--drop) * var(--u)); }
  .dh-slot:hover .dh-card { scale: var(--zoom); translate: 0 calc(var(--drop) * var(--u)); }
  .dh-slot:hover .dh-girl { scale: var(--girl-zoom); translate: calc(10 * var(--u)) 0; }
}

@media (prefers-reduced-motion: reduce) {
  .dh-side, .dh-card, .dh-girl { transition: none !important; }
}
`;

export function DentalHighlights() {
  return (
    <section aria-label="Why practices work with us" className="overflow-x-clip bg-white px-5 lg:px-8">
      <style>{css}</style>

      <div className="dh-wrap">
        <div className="dh-row">
          {/* ── Left: hours saved ────────────────────────────────── */}
          <article className="dh-side">
            <h3 className="dh-title">+36 hrs/wk</h3>
            <p className="dh-text">
              Saved on administrative tasks each week with a dedicated remote coordinator.
            </p>

            <svg viewBox="0 0 230 100" preserveAspectRatio="none" aria-hidden="true" className="dh-chart">
              <defs>
                <linearGradient id="dh-line" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9db4e8" />
                  <stop offset="100%" stopColor="#2a3f6f" />
                </linearGradient>
              </defs>
              <path d="M2 94 C110 90 195 65 227 4 L227 94 Z" fill="#7186bb" fillOpacity="0.08" />
              <path
                d="M2 94 C110 90 195 65 227 4"
                fill="none"
                stroke="url(#dh-line)"
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </article>

          {/* ── Middle: grows to the right, under the right card ─── */}
          <div className="dh-slot">
            <article className="dh-card">
              <div className="dh-girl">
                <Image
                  src={AGENT_SRC}
                  alt="Remote dental coordinator wearing a headset"
                  fill
                  sizes="(min-width: 900px) 32vw, 220px"
                  className="object-contain object-bottom"
                />
              </div>

              <div className="dh-content">
                <div className="dh-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="dh-star" />
                  ))}
                </div>
                <p className="dh-rating">4.9 Client Satisfaction</p>

                <h2 className="dh-heading">
                  Built for U.S. Dental
                  <br />
                  &amp; Healthcare Team
                </h2>
                <p className="dh-services">
                  RCM, New patient coordination,
                  <br />
                  Marketing, Accounting
                </p>
              </div>
            </article>
          </div>

          {/* ── Right: missed calls ──────────────────────────────── */}
          <article className="dh-side">
            <h3 className="dh-title">0 Missed call</h3>
            <p className="dh-text">
              Faster call pickup and follow-ups so fewer new patient inquiries go cold.
            </p>

            <div className="dh-phone">
              <Image src={PHONE_SRC} alt="" fill sizes="(min-width: 900px) 12vw, 100px" className="object-contain object-bottom" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}