import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Offer", href: "/offer" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "Internet Packages", href: "/pricing?category=internet" },
  { label: "Digital TV Packages", href: "/pricing?category=tv" },
  { label: "Special Offers", href: "/offer" },
];

export default function Footer() {
  return (
    <footer className="border-t bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600">N</span>
            NetSphere
          </Link>
          <p className="text-sm text-gray-400">
            Fast, reliable internet and digital TV for your home and business.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Services</h4>
          <ul className="space-y-2 text-sm">
            {services.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Rangpur, Bangladesh</li>
            <li>+880 1787749095</li>
            <li>support@netsphere.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} NetSphere. All rights reserved.
      </div>
    </footer>
  );
}