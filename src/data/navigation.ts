/**
 * Site navigation structure. All paths have no trailing slash.
 */
import { services } from "./services";
import { areas, topAreas } from "./areas";

export interface NavItem {
  label: string;
  href: string;
  /** Optional dropdown children (desktop) / nested list (mobile). */
  children?: NavItem[];
}

/** Primary header navigation. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: s.path })),
  },
  {
    label: "Areas We Cover",
    href: "/service-areas",
    children: areas.map((a) => ({ label: a.name, href: a.path })),
  },
  { label: "Prices", href: "/prices" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Footer column structure. */
export const footerNav: {
  company: NavItem[];
  services: NavItem[];
  areas: NavItem[];
  allAreas: NavItem[];
  legal: NavItem[];
} = {
  /** "Quick links" column in the footer. */
  company: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Areas We Cover", href: "/service-areas" },
    { label: "Prices", href: "/prices" },
    { label: "Gallery", href: "/gallery" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  services: services.map((s) => ({ label: s.title, href: s.path })),
  areas: topAreas.map((a) => ({ label: a.name, href: a.path })),
  allAreas: areas.map((a) => ({ label: a.name, href: a.path })),
  legal: [
    { label: "Terms", href: "/terms" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Cookies policy", href: "/cookies" },
  ],
};

/** Primary conversion CTA used in the header, mobile menu and sticky bar. */
export const primaryCta = { label: "Get a Free Quote", href: "/contact" } as const;
