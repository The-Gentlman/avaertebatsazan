/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        type: "product",
        name: "",
        nameFa: "",
        description: "",
        title: "",
        brand: "",
        quantity: 0,
        price: 0,
        image: "",
        typeArray: "",
        categoryIds: [],
        isActive: true,
        isAvailable: true
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await fetch("/api/admin");
            const data = await res.json();
            setCategories(data.categories || []);
            setProducts(data.products || []);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const submitData = {
            ...formData,
            price: parseFloat(formData.price as any),
            quantity: parseInt(formData.quantity as any),
            images: formData.image ? [formData.image] : [],
            typeArray: formData.typeArray ? formData.typeArray.split(",") : [],
            categoryIds: formData.categoryIds.map(Number),
        };

        try {
            const res = await fetch("/api/admin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(submitData),
            });

            if (!res.ok) {
                const errorData = await res.json();
                alert(`Error: ${errorData.error}`);
                return;
            }

            await fetchData();
            setFormData({ ...formData, name: "", description: "", title: "", brand: "", quantity: 0, price: 0, image: "" });
        } catch (error) {
            console.error("Error submitting data:", error);
        }
    };

    return (
        <div className="container mx-auto p-4 pt-28">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

            <form onSubmit={handleSubmit} className="mb-8">
                <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="mb-2 p-2 border"
                >
                    <option value="product">Product</option>
                    <option value="category">Category</option>
                </select>

                <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mb-2 p-2 border w-full"
                />

                {formData.type === "category" && (
                    <input
                        type="text"
                        placeholder="Name (Farsi)"
                        value={formData.nameFa}
                        onChange={(e) => setFormData({ ...formData, nameFa: e.target.value })}
                        className="mb-2 p-2 border w-full"
                    />
                )}

                <textarea
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="mb-2 p-2 border w-full"
                />

                {formData.type === "product" && (
                    <>
                        <input
                            type="text"
                            placeholder="Title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="mb-2 p-2 border w-full"
                        />
                        <input
                            type="text"
                            placeholder="Brand"
                            value={formData.brand}
                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                            className="mb-2 p-2 border w-full"
                        />
                        <input
                            type="number"
                            placeholder="Quantity"
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                            className="mb-2 p-2 border w-full"
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                            className="mb-2 p-2 border w-full"
                        />
                        <select
                            multiple
                            value={formData.categoryIds}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    categoryIds: Array.from(e.target.selectedOptions, (option) => Number(option.value)),
                                })
                            }
                            className="mb-2 p-2 border w-full"
                        >
                            {categories.map((cat: any) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </>
                )}

                <input
                    type="text"
                    placeholder="Image URL"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="mb-2 p-2 border w-full"
                />

                <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                    Save
                </button>
            </form>
        </div>
    );
}
