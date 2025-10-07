
"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-green-100 px-6">
      <h1 className="text-6xl font-bold text-green-800 mb-6">404</h1>
      <h2 className="text-3xl font-semibold text-black mb-4">Page Not Found</h2>
      <p className="text-gray-700 mb-8 text-center">
        The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-black transition font-semibold"
      >
        Go Back Home
      </Link>
    </section>
  );
}
