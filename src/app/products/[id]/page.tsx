import { getProductDetails } from "@/lib/api";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Metadata } from "next";
import Image from "next/image";

type Props = {
  params: Promise<{ id: string }>;
};


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await getProductDetails(id);
    return { title: res.data.product.name };
  } catch {
    return { title: "Product Not Found" };
  }
}

export default async function ProductDetailsPage({ params }: Props) {
  const { id } = await params;


  const response = await getProductDetails(id);


  if (!response || !response.data?.product) {
    notFound();
  }

  const { product, similarProducts } = response.data;

  
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        
        <div className="bg-gray-50 rounded-2xl overflow-hidden border">
          <Image
            src={product.image}
            alt={product.name}
            className="w-full h-auto object-cover"
            width={700}
            height={700}
          />
        </div>

       
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">
              {product.brand}
            </span>
            <h1 className="text-4xl font-bold mt-2">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-yellow-500 font-bold">
                ★ {product.rating}
              </span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600 capitalize">
                {product.category}
              </span>
            </div>
          </div>

          <p className="text-3xl font-semibold text-gray-900">
            ${product.price}
          </p>

          <div className="border-t border-b py-6">
            <h3 className="font-medium mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm">
              <span className="font-semibold">Availability:</span>{" "}
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>
          </div>
        </div>
      </div>

     
      {similarProducts && similarProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
