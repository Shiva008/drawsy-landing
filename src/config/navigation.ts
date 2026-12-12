export const NAV_LINKS = [
  { label: "Use Cases", href: "/#use-cases" },
  { label: "Companion", href: "/companion" },
  { label: "Connectors", href: "/#connectors" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
] as const;

export function isActiveNavLink(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}
