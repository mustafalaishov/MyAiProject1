import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@example.com" }, update: {},
    create: { email: "demo@example.com", firstName: "Demo", lastName: "Seller",
      passwordHash: await bcrypt.hash("DemoPassw0rd!", 12) },
  });
  const rows = [
    ["iPhone 13, 128GB", "Excellent condition, with box and charger.", 1100, 1400, "marneuli", "electronics", "LIKE_NEW"],
    ["Toyota Prius 2012", "Hybrid, well maintained, clean documents.", 14500, null, "rustavi", "vehicles", "USED"],
    ["2-room apartment for rent", "Near center, furnished, renovated.", 600, null, "tbilisi", "realestate", "USED"],
    ["Wooden dining table", "Solid wood, 6 chairs included.", 350, 500, "bolnisi", "home", "USED"],
    ["Kids bicycle", "Age 5-8, barely used.", 90, null, "gardabani", "kids", "LIKE_NEW"],
    ["Looking for used washing machine", "Any brand, working condition.", 250, null, "marneuli", "home", "USED"],
  ] as const;
  await prisma.listing.deleteMany({ where: { userId: user.id } });
  for (const [title, description, price, originalPrice, region, category, condition] of rows) {
    await prisma.listing.create({ data: { title, description, price, originalPrice, region, category, condition,
      type: title.startsWith("Looking") ? "WANTED" : "SALE", currency: "GEL", phone: "995555123456", images: [], userId: user.id } });
  }
}
main().finally(() => prisma.$disconnect());
