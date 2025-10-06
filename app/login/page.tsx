"use client";

import { useForm, SubmitHandler } from "react-hook-form";

interface LoginFormInputs {
  email: string;
  password: string;
}

const Login= () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<LoginFormInputs>();

  const onSubmit: SubmitHandler<LoginFormInputs> = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Login</h2>

      {isSubmitSuccessful && (
        <p className="text-center text-green-700 font-semibold mb-4">
          Successfully submitted!
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          })}
          className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 ${
            errors.email ? "border-red-500" : "border-green-300"
          }`}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: "Password is required" })}
          className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 ${
            errors.password ? "border-red-500" : "border-green-300"
          }`}
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

        <button
          type="submit"
          className="bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-yellow-400 hover:text-green-800 transition font-semibold"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
