import { Role } from "@/app/generated/prisma";
import prisma from "@/app/lib/prisma";
import bcrypt from "bcryptjs";
import FormData from "form-data"; // install: npm install form-data

export const POST = async (req: Request) => {
  try {
    const { name, email, password, imageBase64, role } = await req.json();

    if (!name || !email || !password || !role) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
    }

    if (!["customer", "vendor"].includes(role)) {
      return new Response(JSON.stringify({ error: "Invalid role" }), { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return new Response(JSON.stringify({ error: "Email already registered" }), { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let imageUrl: string | null = null;

    if (imageBase64) {
      const form = new FormData();
      form.append("image", imageBase64);

     const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
    method: "POST",
    body: form as any, 
    headers: form.getHeaders(),
  });

      const imgData = await res.json();

      if (imgData.success && imgData.data?.url) {
        imageUrl = imgData.data.url;
      } else {
        console.error("Image upload failed:", imgData);
      }
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
        image: imageUrl, 
        role: role === "customer" ? Role.customer : Role.vendor,
      },
    });

    return new Response(JSON.stringify({ user }), { status: 200 });
  } catch (err: any) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message || "Failed" }), { status: 500 });
  }
};
