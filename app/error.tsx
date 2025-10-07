// app/error.tsx
"use client";

import Link from "next/link";
import { useEffect } from "react";

interface Props {
  error: Error;
  reset: () => void;
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    // optional: send error to logging service
    console.error("Unhandled error (GlobalError):", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-6">
      <div className="max-w-3xl w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-200 p-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-4">
          Oops! Something went wrong.
        </h1>

        <p className="text-gray-700 mb-6">
          We're sorry — an unexpected error occurred. Try refreshing the page or go back home.
        </p>

        {/* Optional error message for debugging (hide in production) */}
        <details className="text-left bg-gray-50 p-4 rounded-md text-sm text-gray-700 mb-6">
          <summary className="cursor-pointer font-medium">Error details (click to expand)</summary>
          <pre className="whitespace-pre-wrap mt-2 text-xs text-red-600">{error?.message}</pre>
        </details>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => reset?.()}
            className="px-5 py-2 rounded-lg bg-green-700 text-white font-semibold hover:bg-black transition"
          >
            Try again
          </button>

          <Link
            href="/"
            className="px-5 py-2 rounded-lg border border-green-700 text-green-700 font-semibold hover:bg-green-700 hover:text-white transition"
          >
            Go to Home
          </Link>
        </div>

        <p className="mt-6 text-xs text-gray-500">
          If the problem persists, contact support: <span className="font-medium">support@zettabyte.com</span>
        </p>
      </div>
    </div>
  );
}
