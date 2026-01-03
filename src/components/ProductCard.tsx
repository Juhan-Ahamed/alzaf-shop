
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform"
          width={360}
          height={360}
        />
        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold shadow-sm">
          ★ {product.rating}
        </div>
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500 uppercase tracking-widest">
          {product.brand}
        </p>
        <h3 className="font-semibold text-gray-900 line-clamp-1 mt-1">
          {product.name}
        </h3>
        <div className="flex justify-between items-center mt-3">
          <span className="text-lg font-bold">${product.price}</span>
          <span
            className={`text-xs ${
              product.stock > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>
    </Link>
  );
}
