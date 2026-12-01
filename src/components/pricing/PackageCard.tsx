import Link from "next/link";
import type { PackageDTO } from "@/controllers/package.controller";

export default function PackageCard({ pkg, loggedIn }: { pkg: PackageDTO; loggedIn: boolean }) {
  const href = loggedIn
    ? `/dashboard/customer?subscribe=${pkg.id}` // Stripe checkout e replace hobe
    : `/login?callbackUrl=${encodeURIComponent("/pricing")}`;

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-5">
      <span className="w-fit rounded bg-gray-100 px-2 py-0.5 text-xs uppercase">{pkg.type}</span>
      <h3 className="text-lg font-semibold">{pkg.name}</h3>
      <p className="text-2xl font-bold">৳{pkg.price}<span className="text-sm font-normal">/month</span></p>
      {pkg.speed && <p>Speed: {pkg.speed} Mbps</p>}
      {pkg.channels && <p>Channels: {pkg.channels}+</p>}
      <ul className="list-disc pl-5 text-sm">
        {pkg.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <Link href={href} className="mt-auto rounded bg-blue-600 p-2 text-center text-white">
        {loggedIn ? "Subscribe" : "Login to Subscribe"}
      </Link>
    </div>
  );
}