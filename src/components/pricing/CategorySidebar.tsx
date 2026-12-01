import Link from "next/link";

 

 const categories = [
  { label: "All Packages", value: "" },
  { label: "Internet", value: "internet" },
  { label: "Digital TV", value: "tv" },
]; 


export default function CategorySidebar({active}: {active: string}){ 


       return(
              <aside className="w-full shrink-0 md:w-56">
      <ul className="flex gap-2 md:flex-col">
        {categories.map((c) => (
          <li key={c.value}>
            <Link
              href={c.value ? `/pricing?category=${c.value}` : "/pricing"}
              className={`block rounded border px-4 py-2 ${
                active === c.value ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`}
            >
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
       )
}