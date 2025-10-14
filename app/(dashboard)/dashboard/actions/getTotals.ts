// app/dashboard/actions/getTotals.ts

import prisma from "@/app/lib/prisma";


export async function getTotals() {
  const totalUsers = await prisma.user.count();
  const totalProducts = await prisma.product.count();

  return { totalUsers, totalProducts };
}