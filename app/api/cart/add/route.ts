// app/api/cart/add/route.ts
import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";


export async function POST(req: NextRequest) {
  try {
    // ✅ Get the session on the server
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }

    const { productId, quantity } = await req.json();
    if (!productId || !quantity) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    // ✅ Get userId from session
    const userId = session.user.id;

    // Check if item already in cart
    const existing = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } },
    });

    if (existing) {
      const updated = await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
      });
      return NextResponse.json(updated);
    }

    // Create new cart item
    const cartItem = await prisma.cartItem.create({
      data: { userId, productId, quantity },
      include: { product: true },
    });

    return NextResponse.json(cartItem);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
