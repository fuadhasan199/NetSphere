import Link from "next/link";

const categories = [
  { label: "All Packages", value: "" },
  { label: "Internet Plans", value: "internet" },
  { label: "Digital TV", value: "tv" },
];

export default function CategorySidebar({ active }: { active: string }) {
  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-6 lg:w-52">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="mb-2 hidden px-3 pt-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase lg:block">
          Categories
        </p>
        <ul className="flex gap-1.5 overflow-x-auto lg:flex-col">
          {categories.map((c) => {
            const isActive = active === c.value;
            return (
              <li key={c.value} className="shrink-0">
                <Link
                  href={c.value ? `/pricing?category=${c.value}` : "/pricing"}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  <span>{c.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
