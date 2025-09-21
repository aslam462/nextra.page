'use client';

import React from 'react';
import Link from 'next/link';

interface ProductListProps {
  products: any[];
  offers?: boolean;
}

export default function ProductList({ products, offers }: ProductListProps) {
  // Filter for top-rated products if `offers` is true
  const offerProducts = products.filter((p) => p.rating > 4);
  const filteredProducts = offers ? offerProducts : products;

  return (
    <>
      {filteredProducts.map((p) => (
        <Link
          key={p.id}
          href={`/products/${p.id}`}
          className="bg-white rounded-2xl shadow-md shadow-gray-200 p-5 flex flex-col justify-between items-center hover:shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out overflow-hidden min-w-[160px]"
        >
          {/* Image */}
          <div className="w-full h-48 flex items-center justify-center bg-gray-50 rounded-lg">
            <img
              src={p.thumbnail}
              alt={p.title}
              className="max-h-full object-contain"
            />
          </div>

          {/* Content */}
          <div className="mt-4 text-center space-y-2 w-full">
            {/* Title */}
            <h2 className="text-gray-800 font-semibold text-lg line-clamp-1">
              {p.title}
            </h2>

            {/* Category badge */}
            <span className="inline-block text-gray-500 text-xs">
              {p.category}
            </span>

            {/* Price */}
            <p className="text-green-600 font-bold text-xl">
              ${p.price.toFixed(2)}
            </p>
          </div>
        </Link>
      ))}
    </>
  );
}
