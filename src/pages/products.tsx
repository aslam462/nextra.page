import React from "react";
import ProductList from "@/components/ProductList/ProductList";

type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  thumbnail: string;
  rating: number;
};

type ProductsPageProps = {
  products: Product[];
};

export default function ProductsPage({ products }: ProductsPageProps) {
  return (
    <div className="bg-gray-100 mx-auto">
      <h1 className="flex justify-center text-2xl font-bold p-4 pb-4 text-gray-800 tracking-wide">
        Products
      </h1>

      <div className="w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-3">
        <ProductList products={products} />
      </div>
    </div>
  );
}

// Fetch data on each request
export async function getServerSideProps() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=250");
    const data = await res.json();

    return {
      props: {
        products: data.products,
      },
    };
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return { props: { products: [] } };
  }
}
