import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const OFFICIAL_PLANS = [
  { id: "mahasiswa", name: "Mahasiswa", priceIdr: 50000, isActive: true },
  { id: "developer", name: "Developer", priceIdr: 75000, isActive: true },
  { id: "pro", name: "Pro", priceIdr: 150000, isActive: true },
];

async function main() {
  for (const plan of OFFICIAL_PLANS) {
    await prisma.hostingPlan.upsert({
      where: { id: plan.id },
      update: {
        name: plan.name,
        priceIdr: plan.priceIdr,
        isActive: plan.isActive,
      },
      create: plan,
    });
  }

  console.log("Seeded official YiHosting plans:", OFFICIAL_PLANS.map((p) => p.id).join(", "));
}

main()
  .catch((error) => {
    console.error("Failed to seed hosting plans:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
