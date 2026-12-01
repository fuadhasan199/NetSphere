import { auth } from "@/auth";
import { getPackageDTO } from "@/controllers/package.controller";
import CategorySidebar from "@/components/pricing/CategorySidebar";
 import PackageCard from "@/components/pricing/PackageCard";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "" } = await searchParams;
  const [packages, session] = await Promise.all([getPackageDTO(category), auth()]);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 p-6 md:flex-row">
      <CategorySidebar active={category} />
      <section className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {packages.length === 0 && <p>No packages found.</p>}
        {packages.map((p) => (
          <PackageCard key={p.id} pkg={p} loggedIn={!!session} />
        ))}
      </section>
    </main>
  );
}