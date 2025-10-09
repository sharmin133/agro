import prisma from "@/app/lib/prisma";
import bcrypt from "bcryptjs";

export const POST = async (req: Request) => {
  try {
    const { name, email, password, imageBase64 } = await req.json();

    if (!name || !email || !password) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return new Response(JSON.stringify({ error: "Email already registered" }), { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let imageUrl = "";
    if (imageBase64) {
      const form = new FormData();
      form.append("image", imageBase64);

      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
        { method: "POST", body: form }
      );
      const imgData = await res.json();
      imageUrl = imgData.data.url;
    }

    const user = await prisma.user.create({
      data: { name, email, hashedPassword, image: imageUrl },
    });

    return new Response(JSON.stringify({ user }), { status: 200 });
  } catch (err: any) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message || "Failed" }), { status: 500 });
  }
};

