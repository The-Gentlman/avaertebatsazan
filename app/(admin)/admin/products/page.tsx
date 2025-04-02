/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "antd";
import { DataModal, DataTable } from "@/components/admin/DataTable";
import { useState, useEffect } from "react";
import { uploadFile } from "@/hooks/useFileUpload";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        title: "",
        brand: "",
        type: [],
        description: "",
        quantity: 1,
        price: "",
        images: [],
        isActive: true,
        isAvailable: true,
        data: {},
        details: {},
        categories: [],
    });

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch("/api/admin/products");
            const data = await res.json();
            setProducts(data || []);
        } catch (err) {
            console.error("Error fetching products:", err);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await fetch("/api/admin/categories");
            const data = await res.json();
            setCategories(data || []);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    };

    const handleSave = async (newData: any) => {
        const res = await fetch("/api/admin/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newData),
        });

        if (res.ok) {
            fetchProducts();
            setModalOpen(false);
        }
    };

    const columns = [
        { key: "id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "description", label: "Description" },
        { key: "title", label: "Title" },
        { key: "brand", label: "Brand" },
        { key: "quantity", label: "Quantity" },
        { key: "price", label: "Price" },
        { key: "isActive", label: "Active" },
        { key: "isAvailable", label: "Available" },
        { key: "createdAt", label: "Created At" },
        { key: "updatedAt", label: "Updated At" },
        { key: "data", label: "Data" },
        { key: "details", label: "Details" },
        { key: "categories", label: "Categories" },
    ];
    console.log(products)
    return (
        <div className="container mx-auto p-4 pt-20">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard - Products</h1>

            <Button type="primary" onClick={() => setModalOpen(true)}>
                Add New Product
            </Button>

            <DataTable columns={columns} data={products} />

            <DataModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onSave={handleSave}
                initialValues={formData}
                fields={[
                    { name: "name", label: "Name", type: "text", required: true },
                    { name: "title", label: "Title", type: "text", required: true },
                    { name: "brand", label: "Brand", type: "text", required: true },
                    { name: "quantity", label: "Quantity", type: "number", required: false },
                    { name: "price", label: "Price", type: "number", required: false },
                    { name: "data", label: "Data", type: "text", required: true },
                    { name: "details", label: "Details", type: "text", required: true },
                    {
                        name: "categories",
                        label: "Categories",
                        type: "select",
                        multiple: true,
                        options: categories.map((category: any) => ({
                            label: category.name,
                            value: category.id,
                        })),
                        required: true,
                    },
                    { name: "description", label: "Description", type: "textarea" },
                    { name: "isActive", label: "Active", type: "switch" },
                    { name: "isAvailable", label: "Available", type: "switch" },
                    {
                        name: "images",
                        label: "Images",
                        type: "file",
                        multiple: true,
                        fileTypes: ["image/*"],
                    },
                ]}
                onFileUpload={async (files: File[], _fieldName: any) => {
                    const uploadedUrls = await Promise.all(
                        files.map((file) => uploadFile(file, "products"))
                    );
                    return uploadedUrls;
                }}
            />
        </div>
    );
}
