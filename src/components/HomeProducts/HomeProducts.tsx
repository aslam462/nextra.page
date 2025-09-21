"use client";
import React, { useState, useEffect } from "react";
import { ProductService } from "@/services/ProductService";
import ProductList from "../ProductList/ProductList";

export default function HomeProducts() {
    const [products, setProducts] = useState<any[]>([]); // store fetched products
    const [loading, setLoading] = useState(true); // track loading state

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await ProductService.getProducts();
                setProducts(data.products);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []); // runs once when component mounts

    if (loading) {
        return <p className="p-4">Loading products...</p>; 
    }

    return (
        <div className="bg-gray-50">
            <h1 className="flex justify-center text-2xl pb-4 font-bold p-4 text-gray-800 tracking-wide">
            Top Rated
            </h1>

            <ul className= "w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-3">
                <ProductList offers={true} products={products}/>
            </ul>
        </div>
    );
}
