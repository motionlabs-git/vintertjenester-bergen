import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/siteConfig";
import { services } from "@/lib/data/services";

const areaSlugMap: Record<string, string> = {
  bergenhus: "Bergenhus",
  fana: "Fana",
  ytrebygda: "Ytrebygda",
  laksevag: "Laksevåg",
  arna: "Arna",
  fyllingsdalen: "Fyllingsdalen",
  asane: "Åsane",
  arstad: "Årstad",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/om-oss`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/kontakt-oss`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/tjenester/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const areaPages: MetadataRoute.Sitemap = services.flatMap((s) =>
    Object.keys(areaSlugMap).map((area) => ({
      url: `${base}/tjenester/${s.slug}/${area}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  return [...staticPages, ...servicePages, ...areaPages];
}
