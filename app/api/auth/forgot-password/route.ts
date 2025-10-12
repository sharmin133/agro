"use server";

import prisma from "@/app/lib/prisma";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";

export const POST = async (req: Request) => {
  try {
    const { email } = await req.json();
    if (!email) return new Response(JSON.stringify({ error: "Email is required" }), { status: 400 });

    const user = await prisma.user.findUnique({ where: { email } });

    // Always return success to prevent user enumeration
    if (!user) {
      return new Response(JSON.stringify({ message: "If that email exists, a reset link has been sent." }), { status: 200 });
    }

    const token = uuidv4();
    const expired = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    // Remove old tokens for this user
    await prisma.passwordResetToken.deleteMany({ where: { email } });

    // Save new token
    await prisma.passwordResetToken.create({ data: { email, token, expired } });

    const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

    const transporter = nodemailer.createTransport({
       host: process.env.SMTP_HOST,
       port: Number(process.env.SMTP_PORT), 
       secure: false, 
       auth: {
         user: process.env.SMTP_USER,
         pass: process.env.SMTP_PASSWORD,
       },
     });

    await transporter.sendMail({
      from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM_EMAIL}>`,
      to: email,
      subject: "Reset your ZettaAgro password",
      html: `<p>Click <a href="${resetLink}">here</a> to reset your password. Link expires in 1 hour.</p>`,
    });

    return new Response(JSON.stringify({ message: "If that email exists, a reset link has been sent." }), { status: 200 });
  } catch (err: any) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to send email" }), { status: 500 });
  }
};

