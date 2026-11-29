"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error ?? "Something went wrong");
    router.push("/login");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-20 flex max-w-sm flex-col gap-3 rounded-lg border p-6">
      <h1 className="text-xl font-semibold">Register</h1>
      <input name="name" placeholder="Name" required className="rounded border p-2" />
      <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
      <input name="phone" placeholder="Phone" className="rounded border p-2" />
      <input name="password" type="password" placeholder="Password (min 6)" required className="rounded border p-2" />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button disabled={loading} className="rounded bg-blue-600 p-2 text-white disabled:opacity-50">
        {loading ? "Creating..." : "Register"}
      </button>
      <p className="text-sm">Have an account? <Link href="/login" className="text-blue-600">Login</Link></p>
    </form>
  );
}