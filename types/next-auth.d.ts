// /types/next-auth.d.ts
import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "customer" | "vendor"; // ✅ role
      image?: string ;       // ✅ add image
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "customer" | "vendor";
    image?: string ;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "customer" | "vendor";
    image?: string ;
  }
}
