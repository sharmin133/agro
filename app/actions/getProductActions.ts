"use server";

import prisma from "@/app/lib/prisma";

export async function getProducts() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
      },
      orderBy: {
        id: "desc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Fetch single product by id
export async function getProductById(id: number) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!product) throw new Error("Product not found");
    return product;
  } catch (error: any) {
    console.error("Error fetching product:", error);
    throw new Error(error.message || "Failed to fetch product");
  }
}
