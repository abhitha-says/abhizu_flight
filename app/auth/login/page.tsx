"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import Link from "next/link";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const returnUrl = searchParams.get("returnUrl") || "/";

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("/api/auth/login", data);
      const { user, token } = res.data;
      login(user, token);
      router.push(returnUrl);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login to Abhizu</h1>
        {error && <p className="text-red-500 mb-4 text-center text-sm">{error}</p>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input 
              {...register("email", { required: true })} 
              className="w-full border p-2 rounded focus:ring-2 ring-blue-500 outline-none" 
              type="email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input 
              {...register("password", { required: true })} 
              className="w-full border p-2 rounded focus:ring-2 ring-blue-500 outline-none" 
              type="password"
            />
          </div>
          <button 
             disabled={loading}
             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex justify-center"
          >
             {loading ? <Loader2 className="animate-spin" /> : "Login"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
           Don't have an account? <Link href="/auth/register" className="text-blue-600 hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
