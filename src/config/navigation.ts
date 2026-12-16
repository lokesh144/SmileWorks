import type { LucideIcon } from "lucide-react";
import { services } from "@/data/services";

export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = NavLink & {
  /** Sub-pages shown in a dropdown (desktop) or expandable list (mobile). */
  children?: ReadonlyArray<NavLink & { icon?: LucideIcon }>;
};

export const mainNav: ReadonlyArray<NavItem> = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((service) => ({
      label: service.navTitle,
      href: `/services/${service.slug}`,
      icon: service.icon,
    })),
  },
  // { label: "About Us", href: "/about" },
  // { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/ourteam" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: ReadonlyArray<NavLink> = [
  { label: "Home", href: "/" },
  { label: "Why Nepal", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Meet Our Team", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/contact" },
  { label: "Terms of Service", href: "/contact" },
];

export const legalNav: ReadonlyArray<NavLink> = [{ label: "Privacy Notice", href: "/privacy" }];

export const ctas = {
  consultation: { label: "Book a Consultation", href: "/contact" },
  services: { label: "Explore Our Services", href: "/services" },
  quote: { label: "Request a Quote", href: "/contact" },
  pricing: { label: "See Pricing & Process", href: "/pricing" },
  about: { label: "About SmileWorks", href: "/about" },
} as const satisfies Record<string, NavLink>;
