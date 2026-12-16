/**
 * Team profiles for /ourteam.
 *
 * Replace every entry with real, approved people before launch.
 * Place licensed portrait photos in `public/images/team/` and set `photo.src`
 * to a path like `/images/team/first-last.jpg`. When `photo` is omitted, the
 * card shows initials — never use stock photos of unrelated people.
 */
export type TeamMember = {
  /** Stable id used as the React key. */
  id: string;
  name: string;
  title: string;
  linkedinUrl: string;
  photo?: {
    src: string;
    /** Descriptive alt, e.g. "Portrait of Ada Lovelace". */
    alt: string;
  };
};

/**
 * PLACEHOLDER PROFILES — swap these for real SmileWorks team members.
 * LinkedIn URLs below are examples and must be updated.
 */
export const teamMembers: ReadonlyArray<TeamMember> = [
  {
    id: "member-1",
    name: "Dr. Sachin Maskey",
    title: "Visinory/Executive Chaiman",
    linkedinUrl: "https://www.linkedin.com/",
    photo:{
      src: "/teams/SachinMaskey.jpg",
      alt: "Portrait of Dr. Sachin Maskey",
    }
  },
  {
    id: "member-2",
    name: "Dr. Suman Neupane",
    title: "Board Member",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "member-3",
    name: "Prabesh Poudel",
    title: "Chief Operating Officer",
    linkedinUrl: "https://www.linkedin.com/",
    photo:{
      src: "/teams/PrabeshPoudel.jpg",
      alt: "Portrait of Prabesh Poudel",
    }
  },
  {
    id: "member-4",
    name: "Aakriti Wagle",
    title: "Revenue Cycle Management Lead",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "member-5",
    name: "Shruti Malla",
    title: "RCM Coordinator",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "member-6",
    name: "Roshan Khatri",
    title: "Insurance Elegibility Coordinator",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "member-7",
    name: "Hritik Pashwan",
    title: "Marketing Coordinator",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "member-8",
    name: "Rohini Thapa Magar",
    title: "Social Media Manager",
    linkedinUrl: "https://www.linkedin.com/",
  },
    {
    id: "member-9",
    name: "Joyona Solas",
    title: "Marketing Strategy Head",
    linkedinUrl: "https://www.linkedin.com/",
  },
];

export const teamPage = {
  eyebrow: "Our team",
  title: "The People Behind [SmileWorks].",
  lead: "Dedicated professionals who support dental practices with care, clarity and consistency — so your in-office team can focus on patients.",
  sectionEyebrow: "Meet the team",
  sectionTitle: "Experienced support, [built around people].",
  sectionLead:
    "Every engagement is led by professionals who learn how your practice works and stay accountable for the work they take on.",
} as const;
