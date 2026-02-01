import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => {
    console.log(data);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden px-4">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse-slow"></div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white/10 backdrop-blur-3xl border border-white/20 rounded-3xl shadow-2xl p-10 space-y-8 relative overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-indigo-500/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow"></div>

        <div className="text-center z-10 relative">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-300 text-sm">Login to continue</p>
        </div>

        <div className="relative z-10">
          <input
            type="email"
            placeholder=" "
            {...register("email", { required: true })}
            className="peer w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-transparent border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
          <label
            className="absolute left-4 text-gray-300 text-sm transition-all
            peer-placeholder-shown:translate-y-2 peer-placeholder-shown:text-base
            peer-focus:-translate-y-1 peer-focus:text-black peer-focus:text-sm"
          >
            Email
          </label>
        </div>

        <div className="relative z-10">
          <input
            type="password"
            placeholder=" "
            {...register("password", { required: true })}
            className="peer w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-transparent border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
          <label
            className="absolute left-4 text-gray-300 text-sm transition-all
            peer-placeholder-shown:translate-y-2 peer-placeholder-shown:text-base
            peer-focus:-translate-y-1 peer-focus:text-black peer-focus:text-sm"
          >
            Password
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-[1.03] active:scale-95 transition-transform transform relative overflow-hidden"
        >
          Sign In
          <span className="absolute inset-0 bg-white/10 rounded-xl opacity-0 hover:opacity-20 transition-opacity"></span>
        </button>

        <p className="text-center text-gray-300 text-sm z-10 relative">
          Don’t have an account?{" "}
          <span className="text-indigo-400 hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
