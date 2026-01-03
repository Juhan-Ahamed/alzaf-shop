import Link from "next/link";
import { getCategories } from "@/lib/api";

export default async function Header() {
  const categoryData = await getCategories();
  const categories = categoryData.data.categories;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter">
          ALZAF STORE
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link href="/" className="text-sm font-medium hover:text-blue-600">
            All Products
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/?category=${cat.slug}`}
              className="text-sm font-medium hover:text-blue-600 capitalize transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        <div className="flex gap-4 items-center">
          <form action="/" method="GET" className="relative hidden sm:block">
            <input
              name="search"
              placeholder="Search..."
              className="border rounded-full px-4 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </form>
        </div>
      </div>
    </header>
  );
}
