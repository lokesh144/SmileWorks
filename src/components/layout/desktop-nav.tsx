"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { NavigationMenu } from "radix-ui";
import { mainNav } from "@/config/navigation";
import { isActivePath } from "@/lib/nav";
import { cn } from "@/lib/utils";

const itemClass =
  "group/nav inline-flex h-8 items-center gap-1.5 px-4 text-[1.05rem] font-normal text-blue transition-colors duration-300";

/**
 * Link label with an underline that draws in from the left on hover and
 * retracts to the right on leave. Stays drawn for the current page and while a
 * dropdown is open.
 */
function NavLabel({ label, active }: { label: string; active: boolean }) {
  return (
    <span className="relative">
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-1 left-0 h-[2px] w-full origin-right bg-blue/50 transition-transform duration-300 ease-[cubic-bezier(0.25,0,0.4,1)] motion-reduce:transition-none",
          "group-hover/nav:origin-left group-hover/nav:scale-x-100 group-focus-visible/nav:origin-left group-focus-visible/nav:scale-x-100 group-data-[state=open]/nav:origin-left group-data-[state=open]/nav:scale-x-100",
          active ? "scale-x-100" : "scale-x-0",
        )}
      />
    </span>
  );
}

/**
 * Desktop main navigation. Items with children open an accessible dropdown on
 * hover, click or keyboard.
 */
export function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu.Root
      aria-label="Main"
      delayDuration={80}
      className="hidden lg:block"
    >
      <NavigationMenu.List className="flex items-center gap-1">
        {mainNav.map((link) => {
          const active = isActivePath(pathname, link.href);

          if (!link.children?.length) {
            return (
              <NavigationMenu.Item key={link.href}>
                <NavigationMenu.Link asChild active={active}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={itemClass}
                  >
                    <NavLabel label={link.label} active={active} />
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            );
          }

          return (
            <NavigationMenu.Item key={link.href} className="relative">
              <NavigationMenu.Trigger
                className={cn("group", itemClass, active && "text-blue")}
              >
                <NavLabel label={link.label} active={active} />
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>

              <NavigationMenu.Content className="absolute top-full left-1/2 z-50 w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-1">
                <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-24px_rgb(46_63_109/0.4)]">
                  <ul className="grid grid-cols-2 gap-1 p-3">
                    {link.children.map((child) => {
                      const childActive = pathname === child.href;
                      const Icon = child.icon;
                      return (
                        <li key={child.href}>
                          <NavigationMenu.Link asChild active={childActive}>
                            <Link
                              href={child.href}
                              aria-current={childActive ? "page" : undefined}
                              className="group/item flex items-center gap-3 rounded-2xl p-3 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-blue/[0.06] aria-[current=page]:bg-blue/[0.08]"
                            >
                              {Icon && (
                                <span
                                  aria-hidden="true"
                                  className="grid size-10 shrink-0 place-items-center rounded-xl border border-blue/25 bg-blue/10 text-blue transition-colors group-hover/item:bg-blue group-hover/item:text-white"
                                >
                                  <Icon
                                    className="size-[18px]"
                                    strokeWidth={1.75}
                                  />
                                </span>
                              )}
                              <span className="leading-snug">
                                {child.label}
                              </span>
                            </Link>
                          </NavigationMenu.Link>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="border-t border-line bg-paper px-6 py-4">
                    <NavigationMenu.Link
                      asChild
                      active={pathname === link.href}
                    >
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 font-display text-sm font-bold text-blue hover:underline hover:decoration-2 hover:underline-offset-4"
                      >
                        View all services
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </NavigationMenu.Link>
                  </div>
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
