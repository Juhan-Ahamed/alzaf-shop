import { getBanners, getProducts } from "@/lib/api";
import BannerCarousel from "@/components/BannerCarousel";
import ProductGrid from "@/components/ProductGrid";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function HomePage({ searchParams }: Props) {
  const resolvedParams = await searchParams;


  const queryString = new URLSearchParams(
    resolvedParams as Record<string, string>
  ).toString();

  const [bannerData, productData] = await Promise.all([
    getBanners(),
    getProducts(queryString),
  ]);

  return (
    <main className="container mx-auto px-4">
      <BannerCarousel banners={bannerData.data.banners} />
      <h2 className="text-2xl font-bold my-8">Featured Products</h2>
      <ProductGrid products={productData.data.products} />
    </main>
  );
}
