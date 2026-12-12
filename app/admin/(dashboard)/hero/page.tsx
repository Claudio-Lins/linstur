import { prisma } from "@/lib/prisma";
import { HeroManager } from "@/components/admin/HeroManager";

export default async function AdminHeroPage() {
  const images = await prisma.heroImage.findMany({
    orderBy: { order: "asc" },
  });

  return <HeroManager initialImages={images} />;
}
