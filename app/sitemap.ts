import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://shinkadev.org";

const languages = {
  ru: `${siteUrl}/`,
  en: `${siteUrl}/?lang=en`,
  "x-default": `${siteUrl}/`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${siteUrl}/?lang=en`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages },
    },
  ];
}
