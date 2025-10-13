"use server";

import prisma from "@/app/lib/prisma";

export const POST = async (req: Request) => {
  const { email, token } = await req.json();
  if (!email || !token) return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });

  const otp = await prisma.twoFactorToken.findUnique({ where: { token } });
  if (!otp || otp.email !== email) return new Response(JSON.stringify({ error: "Invalid OTP" }), { status: 400 });

  if (new Date() > new Date(otp.expired)) {
    return new Response(JSON.stringify({ error: "OTP expired" }), { status: 400 });
  }

  // Delete OTP after verification
  await prisma.twoFactorToken.delete({ where: { token } });

  return new Response(JSON.stringify({ message: "OTP verified" }), { status: 200 });
};



