import Link from "next/link";
import type { PackageDTO } from "@/controllers/package.controller";

export default function PackageCard({ pkg, loggedIn }: { pkg: PackageDTO; loggedIn: boolean }) {
  const href = loggedIn
    ? `/dashboard/customer?subscribe=${pkg.id}`
    : `/login?callbackUrl=${encodeURIComponent("/pricing")}`;

  const isInternet = pkg.type === "internet";

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50">
      {/* Top Subtle Gradient Bar */}
      <div
        className={`absolute inset-x-0 top-0 h-1 ${
          isInternet
            ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600"
            : "bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600"
        }`}
      />

      <div>
        {/* Category Tag & Title */}
        <div className="flex items-center justify-between">
          <span
            className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase ${
              isInternet
                ? "bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400"
                : "bg-purple-50 text-purple-600 dark:bg-purple-950/70 dark:text-purple-400"
            }`}
          >
            {isInternet ? "Fiber Internet" : "Digital TV"}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          {pkg.name}
        </h3>

        {/* Price Display */}
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            ৳{pkg.price}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/ month</span>
        </div>

        {/* Speed or Channels Highlight Box */}
        <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 ring-1 ring-slate-200/60 dark:bg-slate-800/60 dark:ring-slate-700/60">
          {pkg.speed && (
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Bandwidth</span>
              <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                {pkg.speed} Mbps
              </span>
            </div>
          )}
          {pkg.channels && (
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Channels</span>
              <span className="text-sm font-extrabold text-purple-600 dark:text-purple-400">
                {pkg.channels}+ HD/SD
              </span>
            </div>
          )}
        </div>

        {/* Features List */}
        <ul className="mt-4 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Button */}
      <Link
        href={href}
        className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
      >
        <span>{loggedIn ? "Subscribe Now" : "Login to Subscribe"}</span>
        <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </Link>
    </div>
  );
}
