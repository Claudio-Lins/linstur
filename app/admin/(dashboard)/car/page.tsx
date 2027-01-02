// app/admin/(dashboard)/car/page.tsx
// ALTERAÇÃO (02/01/2027): página do CMS para as fotos do carro.
import { prisma } from "@/lib/prisma";
import { CarManager } from "@/components/admin/CarManager";

export default async function AdminCarPage() {
  const images = await prisma.carImage.findMany({
    orderBy: { order: "asc" },
  });

  return <CarManager initialImages={images} />;
}
