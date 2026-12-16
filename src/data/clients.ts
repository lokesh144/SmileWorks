/**
 * Client logos for the home page "Our clients" strip.
 *
 * Only list practices that have approved the use of their name and logo.
 * Put logo files in `public/images/clients/` (transparent PNG or WebP, roughly
 * 320×120) and set `logo` to e.g. "/images/clients/bright-smiles.png".
 * While `logo` is null, a neutral placeholder tile is shown in its place.
 */
export type Client = {
  id: string;
  name: string;
  logo: string | null;
};

export const clientsSection = {
  eyebrow: "Our clients",
  title: "Trusted by U.S. Dental & [Healthcare Practices].",
} as const;

export const clients: ReadonlyArray<Client> = [
  { id: "client-1", name: "Client practice 1", logo: null },
  { id: "client-2", name: "Client practice 2", logo: null },
  { id: "client-3", name: "Client practice 3", logo: null },
  { id: "client-4", name: "Client practice 4", logo: null },
  { id: "client-5", name: "Client practice 5", logo: null },
];
