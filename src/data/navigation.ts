export type NavItem = {
  label: string;
  href: string;
};

export const navigation: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Tech Stack", href: "/tech-stack" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation: NavItem[] = [
  ...navigation,
  { label: "Resume", href: "/resume" },
];
