"use client";

import { useState, useEffect } from "react";

export default function AdminDataPage() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await fetch("/api/admin");
            const data = await res.json();

            if (res.ok) {
                setCategories(data.categories || []);
                setProducts(data.products || []);
            } else {
                setError(data.error || "Failed to fetch data.");
            }
        } catch (err) {
            setError("Error fetching data. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">📦 Admin Data Overview</h1>

            {loading && <p>Loading data...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {/* Categories Table */}
            <h2 className="text-xl font-semibold mt-6">📂 Categories</h2>
            <table className="w-full border-collapse border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Name (Farsi)</th>
                        <th className="border p-2">Description</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((cat: any) => (
                        <tr key={cat.id} className="text-center">
                            <td className="border p-2">{cat.id}</td>
                            <td className="border p-2">{cat.name}</td>
                            <td className="border p-2">{cat.nameFa}</td>
                            <td className="border p-2">{cat.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Products Table */}
            <h2 className="text-xl font-semibold mt-6">🛒 Products</h2>
            <table className="w-full border-collapse border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Title</th>
                        <th className="border p-2">Brand</th>
                        <th className="border p-2">Quantity</th>
                        <th className="border p-2">Price</th>
                        <th className="border p-2">Categories</th>
                        <th className="border p-2">Image</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product: any) => (
                        <tr key={product.id} className="text-center">
                            <td className="border p-2">{product.id}</td>
                            <td className="border p-2">{product.name}</td>
                            <td className="border p-2">{product.title}</td>
                            <td className="border p-2">{product.brand}</td>
                            <td className="border p-2">{product.quantity}</td>
                            <td className="border p-2">${product.price}</td>
                            <td className="border p-2">
                                {product.categories?.map((cat: any) => cat.name).join(", ")}
                            </td>
                            <td className="border p-2">
                                {product.image ? (
                                    <img src={product.image} alt={product.name} className="w-16 h-16 mx-auto" />
                                ) : (
                                    "No Image"
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
