"use server";

import prisma from "@/app/lib/prisma";
import bcrypt from "bcryptjs";

export const POST = async (req: Request) => {
  try {
    const { token, password } = await req.json();
    if (!token || !password) return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });

    const tokenRecord = await prisma.passwordResetToken.findUnique({ where: { token } });
    if (!tokenRecord || tokenRecord.expired < new Date()) {
      return new Response(JSON.stringify({ error: "Invalid or expired token" }), { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email: tokenRecord.email },
      data: { hashedPassword },
    });

    // Delete token after use
    await prisma.passwordResetToken.deleteMany({ where: { email: tokenRecord.email } });

    return new Response(JSON.stringify({ message: "Password reset successful" }), { status: 200 });
  } catch (err: any) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to reset password" }), { status: 500 });
  }
};
