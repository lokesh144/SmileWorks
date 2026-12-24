"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/animations/magnetic";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { ctas } from "@/config/navigation";
import { cn } from "@/lib/utils";

/**
 * Sticky header. Every page opens with a dark hero, so the header starts
 * transparent with light text and switches to a light, blurred surface
 * once the page scrolls.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(true);

  // useEffect(() => {
  //   const update = () => setScrolled(window.scrollY > 12);
  //   update();
  //   window.addEventListener("scroll", update, { passive: true });
  //   return () => window.removeEventListener("scroll", update);
  // }, []);

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className={cn(
        "fixed inset-x-0 top-3 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-(--ease-soft) mx-6 md:mx-26 rounded-lg",
        scrolled
          ? "border-line/80 bg-white/90 shadow-[0_10px_30px_-20px_rgb(17_17_17/0.35)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent [--focus:var(--color-blue)]",
      )}
    >
      <Topbar hidden={scrolled} />
      <div
        className={cn(
          "container-site flex items-center justify-between gap-4 transition-[height] duration-500 ease-(--ease-soft)",
          scrolled ? "h-15 md:h-18" : "h-(--header-height)",
        )}
      >
        <Logo tone={"light"} />

        <DesktopNav pathname={pathname} />

        <div className="flex items-center gap-2 sm:gap-3">
          <Magnetic className="hidden sm:inline-flex">
            <Button asChild size="sm" className="text-white bg-primary!">
              <Link href={ctas.consultation.href}>{ctas.consultation.label}</Link>
            </Button>
          </Magnetic>
          <MobileNav pathname={pathname} scrolled={scrolled} />
        </div>
      </div>
    </header>
  );
}
