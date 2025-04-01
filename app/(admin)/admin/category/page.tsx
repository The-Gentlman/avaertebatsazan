/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import { useState, useEffect } from 'react';
import { uploadFile } from '@/hooks/useFileUpload';

export default function AdminCategoryPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        nameFa: '',
        description: '',
        image: '',
        isActive: true,
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await fetch("/api/admin/categories");
            const data = await res.json();
            setCategories(data || []);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const newCategoryData = {
            ...formData,
            isActive: formData.isActive,
        };

        const res = await fetch('/api/admin/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCategoryData),
        });

        if (res.ok) {
            fetchCategories();
            setFormData({
                name: '',
                nameFa: '',
                description: '',
                image: '',
                isActive: true,
            });
            setIsModalOpen(false);
        }
    };

    const handleFileUpload = async (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadedUrl = await uploadFile(file, 'category');
        if (uploadedUrl) {
            setFormData({ ...formData, image: uploadedUrl });
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard - Categories</h1>

            <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-500 text-white p-2 rounded mb-4"
            >
                Add New Category
            </button>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <h2 className="text-xl font-bold mb-2">Categories</h2>
                    {categories.map((category: any) => (
                        <div key={category.id} className="p-2 border mb-2">
                            <p>{category.name} {category.nameFa && `(${category.nameFa})`}</p>
                            <p>{category.description}</p>
                            <p>{category.isActive ? 'Active' : 'Inactive'}</p>
                            {category.image && <img src={category.image} alt={category.name} className="w-32 h-32 object-cover" />}
                        </div>
                    ))}
                </div>
            </div>

            {/* Category Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded w-1/3">
                        <h2 className="text-xl font-bold mb-4">Add Category</h2>
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="mb-2 p-2 border w-full"
                            />

                            <input
                                type="text"
                                placeholder="Name (Farsi)"
                                value={formData.nameFa}
                                onChange={(e) => setFormData({ ...formData, nameFa: e.target.value })}
                                className="mb-2 p-2 border w-full"
                            />

                            <textarea
                                placeholder="Description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="mb-2 p-2 border w-full"
                            />

                            <div className="mb-2">
                                <label htmlFor="imageUpload" className="block mb-2">Category Image (optional)</label>
                                <input
                                    type="file"
                                    id="imageUpload"
                                    onChange={handleFileUpload}
                                    className="mb-2"
                                />
                                {formData.image && <img src={formData.image} alt="Category Image" className="w-32 h-32 object-cover" />}
                            </div>

                            <div className="mb-2">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={formData.isActive}
                                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                    />
                                    Active
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="bg-blue-500 text-white p-2 rounded"
                            >
                                Save Category
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="bg-red-500 text-white p-2 rounded ml-2"
                            >
                                Cancel
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
