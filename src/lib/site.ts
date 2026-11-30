export const siteConfig = {
  name: "Pivot Group",
  shortName: "Pivot",
  assistantName: "Pivot AI",
  description:
    "Pivot provides specialist SEMH education for children aged 5–18 in Leeds and Kirklees. Calm. Safe. Connected. A place where every child belongs.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  official: "https://pivot-group.uk",
  phoneLeeds: "0113 320 4069",
  phoneLeedsHref: "tel:01133204069",
  phoneKirklees: "01484 295350",
  phoneKirkleesHref: "tel:01484295350",
  email: "info@pivot-group.co.uk",
  emailHref: "mailto:info@pivot-group.co.uk",
} as const;

/** Absolute link to a page on the live Pivot site. */
export const pivot = (path: string) => `${siteConfig.official}${path}`;
