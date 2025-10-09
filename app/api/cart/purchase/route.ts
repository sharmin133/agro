
import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId } = await req.json();

  if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

  // For simplicity, mark purchased items as deleted
  await prisma.cartItem.deleteMany({ where: { userId } });

  return NextResponse.json({ success: true, message: "Purchase completed!" });
}
