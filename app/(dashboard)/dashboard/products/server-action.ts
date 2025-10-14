"use server";

import prisma from "@/app/lib/prisma";


export async function addProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const price = parseFloat(formData.get("price") as string);
  const description = formData.get("description") as string;
  const rating = parseInt(formData.get("rating") as string);
  const categoryId = parseInt(formData.get("categoryId") as string);

  // Validate categoryId exists
  const categoryExists = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  if (!categoryExists) throw new Error("Invalid categoryId");

  // Handle base64 image from client
  const imageBase64 = formData.get("imageBase64") as string;
  if (!imageBase64) throw new Error("Image not provided");

  const imgbbApiKey = process.env.IMGBB_API_KEY;

  // Send base64 directly to imgbb
  const imgbbForm = new FormData();
  imgbbForm.append("image", imageBase64);

  const imgbbRes = await fetch(
    `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
    { method: "POST", body: imgbbForm }
  );
  const imgbbData = await imgbbRes.json();
  const imageUrl = imgbbData.data.url;

  console.log("Image URL:", imageUrl);

  // Save product to database
  const product = await prisma.product.create({
    data: { name, price, description, rating, categoryId, image: imageUrl },
  });

  return product;
}

// Fetch categories for client
export async function getCategories() {
  return prisma.category.findMany();
}
