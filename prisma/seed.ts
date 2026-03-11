import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import path from "path";

config({ path: path.resolve(process.cwd(), ".env.local") });

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const products = [
    { skuCode: "ABC123", productName: "CORDLESS DRILL" },
    { skuCode: "ABCF44", productName: "PRESSURE WASHER" },
    { skuCode: "WW3322", productName: "WATCH" },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { skuCode: product.skuCode },
      update: { productName: product.productName },
      create: product,
    });
    console.log(`Seeded: ${product.skuCode} - ${product.productName}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
