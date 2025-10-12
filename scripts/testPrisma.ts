
import { Role } from "@/app/generated/prisma";
import prisma from "@/app/lib/prisma";
import bcrypt from "bcryptjs";


async function main() {
  const role: "customer" | "vendor" = "customer";
  const hashedPassword = await bcrypt.hash("test123", 10);

  const newUser = await prisma.user.create({
    data: {
      name: "Test User",
      email: "testuser@example.com",
      hashedPassword,
      role: role === "customer" ? Role.customer : Role.vendor, // ✅ now TS knows Role
    },
  });
}