import Image from "next/image";
import { BriefcaseBusiness  } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase();
}

export function TeamMemberCard({
  member,
  className,
}: {
  member: TeamMember;
  className?: string;
}) {
  const initials = initialsFor(member.name);

  return (
    <article
      className={cn(
        "card-lift group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white",
        className,
      )}
    >
      <div className="relative aspect-[5/5] overflow-hidden bg-stone">
        {member.photo ? (
          <Image
            src={member.photo.src}
            alt={member.photo.alt}
            fill
            unoptimized
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-500 ease-(--ease-soft) group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-stone via-paper to-stone"
          >
            <span className="font-display text-5xl font-bold tracking-tight text-ink/20">{initials}</span>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/5 to-transparent" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="min-w-0">
          <h3 className="type-h3 text-blue">{member.name}</h3>
          <p className="mt-1.5 text-sm font-medium leading-snug text-copy">{member.title}</p>
        </div>

        <a
          href={member.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-semibold text-ink transition-colors duration-300 hover:border-ink/30 hover:bg-stone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
        >
          <BriefcaseBusiness  aria-hidden="true" className="size-4" />
          LinkedIn
        </a>
      </div>
    </article>
  );
}
