import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/shared/section-heading";
import { TeamMemberCard } from "@/components/sections/team/team-member-card";
import { teamMembers, teamPage } from "@/data/team";

export function TeamGrid() {
  if (teamMembers.length === 0) {
    return (
      <Section tone="paper" aria-labelledby="team-heading">
        <div className="container-site">
          <SectionHeading
            id="team-heading"
            eyebrow={teamPage.sectionEyebrow}
            title={teamPage.sectionTitle}
            lead="Team profiles will appear here once approved names, titles, photos and LinkedIn links are added in src/data/team.ts."
          />
        </div>
      </Section>
    );
  }

  return (
    <Section tone="paper" aria-labelledby="team-heading">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="team-heading"
            eyebrow={teamPage.sectionEyebrow}
            title={teamPage.sectionTitle}
            lead={teamPage.sectionLead}
          />
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" as="ul">
          {teamMembers.map((member) => (
            <StaggerItem key={member.id} as="li" className="h-full list-none">
              <TeamMemberCard member={member} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
