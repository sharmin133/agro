"use server";

import prisma from "@/app/lib/prisma";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";

export const POST = async (req: Request) => {
  const { email } = await req.json();
  if (!email) return new Response(JSON.stringify({ error: "Email is required" }), { status: 400 });

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });

  const token = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
  const expired = new Date(Date.now() + 10 * 60 * 1000); // expires in 10 minutes

  // Delete old OTP
  await prisma.twoFactorToken.deleteMany({ where: { email } });

  // Save new OTP
  await prisma.twoFactorToken.create({ data: { email, token, expired } });

 const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT), // 587
    secure: false, // TLS
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM_EMAIL}>`,
    to: email,
    subject: "Your 2FA OTP Code",
    html: `<p>Your OTP code is <b>${token}</b>. It expires in 10 minutes.</p>`,
  });

  return new Response(JSON.stringify({ message: "OTP sent" }), { status: 200 });
};
