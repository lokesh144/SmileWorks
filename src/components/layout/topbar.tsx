import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const { phone, location, hours, email } = siteConfig.contact;

export const hasTopbar = Boolean(phone || location || hours || email);

/** Contact strip above the main nav. Collapses once the page scrolls. */
export function Topbar({ hidden }: { hidden: boolean }) {
  if (!hasTopbar) return null;

  return (
    <div
      inert={hidden}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-soft)",
        hidden ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
      )}
    >
      <div className="overflow-hidden">
        <div className="border-b border-white/10 bg-primary text-white">
          <div className="container-site flex h-(--topbar-height) items-center gap-6 text-[0.8125rem]">
            {(location || hours) && (
              <ul className="hidden items-center gap-6 md:flex">
                {location && (
                  <li className="hidden items-center gap-2 md:inline-flex">
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="sr-only">Location: </span>
                    {location}
                  </li>
                )}
                {/* {hours && (
                  <li className="inline-flex items-center gap-2">
                    <Clock aria-hidden="true" className="size-3.5 shrink-0 text-blue" />
                    <span className="sr-only">Availability: </span>
                    {hours}
                  </li>
                )} */}
              </ul>
            )}
            {(phone || email) && (
              <div className="ml-auto flex items-center gap-6">
                {phone && (
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 font-semibold text-white transition-colors duration-300 hover:text-gold-soft"
                  >
                    <Phone aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="sr-only">Call us: </span>
                    {phone}
                  </a>
                )}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="hidden items-center gap-2 font-semibold text-white transition-colors duration-300 hover:text-gold-soft sm:inline-flex"
                  >
                    <Mail aria-hidden="true" className="size-3.5 shrink-0" />
                    <span className="sr-only">Email: </span>
                    {email}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
