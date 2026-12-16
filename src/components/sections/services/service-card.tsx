import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { IconBadge } from "@/components/ui/icon-badge";
import type { Service, Service2 } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, index, className }: { service: Service; index: number; className?: string }) {
  const headingId = `${service.id}-heading`;

  return (
    <article
      id={service.id}
      aria-labelledby={headingId}
      className={cn(
        "group card-lift relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 hover:border-blue/30 md:p-9",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-blue transition-transform duration-500 ease-(--ease-soft) group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        <IconBadge icon={service.icon} size="lg" />
        <span aria-hidden="true" className="font-display text-sm font-extrabold tracking-[0.2em] text-ink/35">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 id={headingId} className="type-h3 mt-7 text-ink">
        {service.title}
      </h3>
      <p className="mt-3 leading-relaxed text-copy">{service.description}</p>

      <div className="mt-7 flex-1 border-t border-line pt-6">
        <p className="type-eyebrow text-copy">How we help</p>
        <ul className="mt-4 grid gap-3">
          {service.tasks.map((task) => (
            <li key={task} className="flex gap-3 leading-relaxed text-ink/85">
              <span aria-hidden="true" className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-blue text-white">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {task}
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/contact?service=${service.id}`}
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full font-display text-sm font-bold text-blue underline decoration-blue/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-blue"
      >
        Discuss this service<span className="sr-only">: {service.title}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}

export function ServiceCard2({ service, index, className }: { service: Service2; index: number; className?: string }) {
  const headingId = `${service.id}-heading`;

  return (
    <article
      id={service.id}
      aria-labelledby={headingId}
      className={cn(
        "group card-lift relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 hover:border-blue/30 md:p-9",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-blue transition-transform duration-500 ease-(--ease-soft) group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        <IconBadge icon={service.icon} size="lg" />
        {/* <span aria-hidden="true" className="font-display text-sm font-extrabold tracking-[0.2em] text-ink/35">
          {String(index + 1).padStart(2, "0")}
        </span> */}
      </div>

      <h3 id={headingId} className="type-h3 mt-7 text-ink">
        {service.title}
      </h3>
      <p className="mt-3 leading-relaxed text-copy">{service.description}</p>

      {/* <Link
        href={`/contact?service=${service.id}`}
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full font-display text-sm font-bold text-blue underline decoration-blue/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-blue"
      >
        Discuss this service<span className="sr-only">: {service.title}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link> */}
    </article>
  );
}