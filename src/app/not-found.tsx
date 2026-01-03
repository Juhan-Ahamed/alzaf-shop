import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Product or Page Not Found</h2>
      <p className="text-gray-500 mb-8 max-w-md">
        We couldn&apos;t find what you&apos;re looking for. It might have been
        moved or doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Back to Homepage
      </Link>
    </div>
  );
}
