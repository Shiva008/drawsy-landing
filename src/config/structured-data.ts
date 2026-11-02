import { domains, siteConfig } from "./site";

/** Defined once, on https://drawsyai.com. This host only points at that @id. */
export const organizationId = `${domains.product}/#organization`;

/** This host's site name. Do not also use "Drawsy AI"; that name belongs to drawsyai.com. */
export const workspaceSiteName = "Drawsy AI Workspace";

/**
 * App host entity. The canvas host owns the Organization node.
 * Do not repeat logo, email, legalName, or sameAs here.
 */
export function workspaceStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
      },
      {
        "@type": "WebSite",
        "@id": `${domains.marketing}/#website`,
        name: workspaceSiteName,
        url: `${domains.marketing}/`,
        description: siteConfig.description,
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${domains.marketing}/#workspace`,
        name: workspaceSiteName,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${domains.marketing}/`,
        description: siteConfig.description,
        publisher: { "@id": organizationId },
      },
    ],
  };
}
