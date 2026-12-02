import { auth } from "@/auth";

import CategorySidebar from "@/components/pricing/CategorySidebar";
import PackageCard from "@/components/pricing/PackageCard";
import { getPackageDTO } from "@/controllers/package.controller";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "" } = await searchParams;
  const [packages, session] = await Promise.all([getPackageDTO(category), auth()]);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
        {/* Top Compact Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end dark:border-slate-800">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              NetSphere Packages
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Choose Your Connection Plan
            </h1>
          </div>
          <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
            High-speed fiber broadband and crystal-clear digital TV packages with 24/7 dedicated support.
          </p>
        </div>

        {/* Main Content: Sidebar + Wide Grid */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <CategorySidebar active={category} />

          <section className="grid flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {packages.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-slate-500 dark:text-slate-400">No packages found.</p>
              </div>
            ) : (
              packages.map((p) => (
                <PackageCard key={p.id} pkg={p} loggedIn={!!session} />
              ))
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
