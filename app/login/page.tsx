"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const router = useRouter();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    // Step 1: Sign in credentials
    const res = await signIn("credentials", { email, password, redirect: false });

    if (res?.error) {
      toast.error(res.error, { autoClose: 3000 });
      return;
    }

    // Step 2: Send OTP
    const otpRes = await fetch("/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!otpRes.ok) {
      const data = await otpRes.json();
      toast.error(data.error || "Failed to send OTP");
      return;
    }

    setOtpSent(true);
    toast.success("OTP sent to your email", { autoClose: 3000 });
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, token: otp }),
    });

    const data = await res.json();
    if (res.ok) {
      toast.success("Login complete!", { autoClose: 3000 });
      setTimeout(() => router.push("/"), 1500);
    } else {
      toast.error(data.error || "Invalid OTP", { autoClose: 3000 });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 px-6">
      <ToastContainer position="top-center" />
      {!otpSent ? (
        <form onSubmit={handleLogin} className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4">
          <h2 className="text-3xl md:text-5xl font-bold text-green-700 text-center">Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border rounded px-3 py-2 focus:outline-green-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border rounded px-3 py-2 focus:outline-green-500"
          />

          <a href="/forgot-password" className="text-sm text-green-700 hover:underline text-right">
            Forgot password?
          </a>
          <button type="submit" className="bg-green-700 text-white py-2 rounded hover:bg-green-900 transition">
            Login
          </button>

           <p className="mt-4 text-lg text-center text-black">
          New to this site?{' '}
          <Link href="/register" className="text-red-600 underline hover:text-red-800">
            Register
          </Link>
        </p>
          
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-green-700 text-center">Enter OTP</h2>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className="border rounded px-3 py-2 focus:outline-green-500"
          />
          <button type="submit" className="bg-green-700 text-white py-2 rounded hover:bg-green-900 transition">
            Verify OTP
          </button>
        </form>
        
      )}

      
    </div>
  );
}





