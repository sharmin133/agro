"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";

type FormValues = {
  name: string;
  email: string;
  password: string;
};

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log("Form Data:", data);
    reset();
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg border border-green-200 p-10 rounded-2xl shadow-xl">
        <h2 className="text-4xl font-bold text-green-800 text-center mb-6">
          Create Account
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Join us today and start your journey with ZettaAgro
        </p>

        {isSubmitSuccessful && (
          <p className="text-center text-green-700 font-semibold mb-4">
            ✅ Successfully registered!
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          {/* Name */}
          <div>
            <input
              type="text"
              placeholder="Full Name"
              {...register("name", { required: "Name is required" })}
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                errors.name ? "border-red-500" : "border-green-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email Address"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email format",
                },
              })}
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                errors.email ? "border-red-500" : "border-green-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                errors.password ? "border-red-500" : "border-green-300"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-black transition font-semibold text-lg"
          >
            Register
          </button>

          {/* Footer Links */}
          <p className="text-center text-gray-700 mt-4">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-green-700 font-semibold hover:text-green-900 transition"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
