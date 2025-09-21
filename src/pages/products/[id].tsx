// pages/products/[id].tsx
import React from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

type Product = {
  id: number;
  title: string;
  category: string;
  description: string;
  price: number;
  thumbnail: string;
};

type ProductPageProps = {
  product: Product;
};

export default function ProductDetails({ product }: ProductPageProps) {
  const { addToCart } = useCart();
  const router = useRouter();

  if (!product) return <p className="p-5">Product not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-xl mt-28">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Image */}
        <div className="flex items-center justify-center bg-gray-50 rounded-lg p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-80 object-contain"
          />
        </div>

        {/* Right: Content */}
        <div className="space-y-5">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            {product.title}
          </h1>

          <span className="text-sm font-medium text-teal-800 bg-gray-200 bg-opacity-30 px-3 py-1 rounded-full">
            {product.category}
          </span>

          <p className="text-gray-600 pt-2">{product.description}</p>

          <p className="text-teal-900 font-bold text-2xl">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={() => {
              addToCart(product);
              router.push("/cart"); // navigate after adding
            }}
            className="mt-3 w-full bg-teal-950 text-white font-medium py-2.5 rounded-lg hover:bg-gray-950 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Fetch product data on server side
export async function getServerSideProps(context: any) {
  const { id } = context.params;

  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await res.json();

    return {
      props: { product },
    };
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return { props: { product: null } };
  }
}
