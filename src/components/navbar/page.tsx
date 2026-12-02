"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";
 
import { logoutAction } from "@/action/auth.actions";



const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Offer", href: "/offer" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();

  const user = session?.user
    ? { name: session.user.name ?? "", role: session.user.role }
    : null;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const linkClass = (href: string) =>
    `rounded-md px-3 py-2 text-md font-medium transition-colors ${
      isActive(href)
        ? "bg-blue-50 text-blue-600"
        : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-25 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 text-xl font-bold text-blue-600">
          
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white">N</span>
          NetSphere
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass(l.href)}>{l.label}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop auth */}
        <div className="hidden items-center gap-2 md:flex">
          {status === "loading" ? (
            <div className="h-9 w-36 animate-pulse rounded-md bg-gray-100" />
          ) : user ? (
            <>
              <Link
                href={`/dashboard/${user.role}`}
                className="rounded-md bg-blue-600 px-4 py-2 text-md font-medium text-white hover:bg-blue-700"
              >
                Dashboard
              </Link>
              <form action={logoutAction}>
                <button className="rounded-md border px-4 py-2 text-md font-medium hover:bg-gray-100">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-md border px-4 py-2 text-md font-medium hover:bg-gray-100">
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-blue-600 px-4 py-2 text-md font-medium text-white hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="rounded-md p-2 hover:bg-gray-100 md:hidden"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t bg-white md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 p-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className={`block ${linkClass(l.href)}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2 border-t pt-3">
              {user ? (
                <>
                  <Link
                    href={`/dashboard/${user.role}`}
                    onClick={() => setOpen(false)}
                    className="rounded-md bg-blue-600 px-4 py-2 text-center text-md font-medium text-white"
                  >
                    Dashboard
                  </Link>
                  <form action={logoutAction}>
                    <button className="w-full rounded-md border px-4 py-2 text-md font-medium">Logout</button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-md border px-4 py-2 text-center text-md font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="rounded-md bg-blue-600 px-4 py-2 text-center text-md font-medium text-white"
                  >
                    Register
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
