import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const SITE_URL = "https://www.linstur.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  try {
    const tours = await prisma.tour.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true },
      orderBy: { order: "asc" },
    });

    const tourEntries: MetadataRoute.Sitemap = tours.map((tour) => ({
      url: `${SITE_URL}/tours/${tour.slug}`,
      lastModified: tour.updatedAt,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

    return [...staticEntries, ...tourEntries];
  } catch {
    return staticEntries;
  }
}
