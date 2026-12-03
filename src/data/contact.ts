import { email, socials } from "../../public/dt";

export type ContactLink = {
  label: string;
  href: string;
};

// Add your profile URL here when it is ready.
const linkedin = "";

export const contactDetails = {
  email,
  links: [
    { label: "Email me", href: `mailto:${email}` },
    { label: "GitHub", href: socials.github },
    { label: "Telegram", href: socials.telegram },
    ...(linkedin ? [{ label: "LinkedIn", href: linkedin }] : []),
  ] satisfies ContactLink[],
};
