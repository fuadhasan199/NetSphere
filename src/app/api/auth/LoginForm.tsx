"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: fd.get("email"),
      password: fd.get("password"),
      redirect: false,
    });
    setLoading(false);
    if (res?.error) return setError("Invalid email or password");
    router.push(callbackUrl);
    router.refresh();
  }

  return (
   


<form
  onSubmit={onSubmit}
  className="mx-auto mt-20 flex w-full max-w-md flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg shadow-gray-100"
>
  <div className="mb-3">
    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
      Welcome back
    </h1>
    <p className="mt-2 text-sm text-gray-500">
      Sign in to your account to continue.
    </p>
  </div>

  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-700">
      Email address
    </label>
    <input
      name="email"
      type="email"
      placeholder="you@example.com"
      required
      className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
    />
  </div>

  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-700">
      Password
    </label>
    <input
      name="password"
      type="password"
      placeholder="Enter your password"
      required
      className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
    />
  </div>

  {error && (
    <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
      {error}
    </p>
  )}

  <button
    disabled={loading}
    className="mt-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {loading ? "Signing in..." : "Sign in"}
  </button>

  <p className="text-center text-sm text-gray-500">
    Don't have an account?{" "}
    <Link
      href="/register"
      className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
    >
      Create account
    </Link>
  </p>
</form>



  );
}