// /types/next-auth.d.ts
import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "customer" | "vendor"; // ✅ add role here
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "customer" | "vendor"; // ✅ add role here
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "customer" | "vendor"; // ✅ add role here
  }
}
