"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [role, setRole] = useState<"customer" | "vendor">("customer"); // Updated role
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setImage(e.target.files[0]);
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(",")[1]);
      reader.onerror = (err) => reject(err);
    });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(""); 
    setIsSuccess(null);

    try {
      let imageBase64: string | undefined;
      if (image) imageBase64 = await fileToBase64(image);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role, imageBase64 }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      toast.success("Registration successful!");
      setIsSuccess(true);
      setName(""); setEmail(""); setPassword(""); setImage(null); setRole("customer");
    }catch (err: unknown) {
  if (err instanceof Error) {
    setMessage(err.message);
  } else {
    setMessage("Registration failed");
  }
  setIsSuccess(false);
}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 px-6">
      <ToastContainer position="top-center" autoClose={3000} />
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4">
        <h2 className="text-3xl md:text-5xl font-bold text-green-700 text-center">Register</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-green-500"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-green-500"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-green-500"
          required
        />
        <input
          type="file"
          onChange={handleFileChange}
          className="border rounded px-3 py-2 focus:outline-green-500"
        />

        {/* Role Selection */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as "customer" | "vendor")}
          className="border rounded px-3 py-2 focus:outline-green-500"
        >
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
        </select>

        <button className="bg-green-700 text-white py-2 rounded hover:bg-green-900 transition">
          Register
        </button>
           <p className="mt-4 text-lg text-center text-black">
          Already have an account?{' '}
          <Link href="/login" className="text-red-600 underline hover:text-red-800">
            Login
          </Link>
        </p>

        {message && (
          <p className={`text-center mt-2 flex items-center justify-center gap-2 ${isSuccess ? "text-green-700" : "text-red-500"}`}>
            {isSuccess ? <FaCheckCircle /> : <FaTimesCircle />}
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
