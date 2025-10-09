"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      toast.error(res.error, { autoClose: 3000 });
    } else {
      toast.success("Login successful!", { autoClose: 3000 });
      setTimeout(() => router.push("/"), 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 px-6">
      <ToastContainer position="top-center" />
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-green-700 text-center">Login</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="border rounded px-3 py-2 focus:outline-green-500"/>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="border rounded px-3 py-2 focus:outline-green-500"/>
        <button className="bg-green-700 text-white py-2 rounded hover:bg-green-900 transition">Login</button>
      </form>
    </div>
  );
}
