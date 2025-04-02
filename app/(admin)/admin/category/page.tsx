/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useState, useEffect } from 'react';
import { Button } from 'antd';
import { DataModal, DataTable } from '@/components/admin/DataTable';
import { uploadFile } from '@/hooks/useFileUpload';

export default function AdminCategoryPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        nameFa: '',
        description: '',
        image: '',
        isActive: true,
    });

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

    const handleSave = async (newData: any) => {
        const res = await fetch('/api/admin/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newData),
        });

        if (res.ok) {
            fetchCategories();
            setIsModalOpen(false);
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'nameFa', label: 'Farsi Name' },
        { key: 'description', label: 'Description' },
        { key: 'image', label: 'Image', render: (text: string) => text ? <img src={text} alt="Category" style={{ width: 50, height: 50 }} /> : 'No Image' },
        { key: 'isActive', label: 'Active', render: (text: boolean) => text ? 'Yes' : 'No' },
    ];
    return (
        <div className="container mx-auto p-4 pt-20">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard - Categories</h1>

            <Button type="primary" onClick={() => setIsModalOpen(true)}>
                Add New Category
            </Button>

            <DataTable columns={columns} data={categories} />

            <DataModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                initialValues={formData}
                fields={[
                    { name: 'name', label: 'Name', type: 'text', required: true },
                    { name: 'nameFa', label: 'Farsi Name', type: 'text' },
                    { name: 'description', label: 'Description', type: 'textarea' },
                    { name: 'isActive', label: 'Active', type: 'switch' },
                    {
                        name: 'image',
                        label: 'Image',
                        type: 'file',
                        multiple: false,
                        fileTypes: ['image/*'],
                    }
                ]}
                onFileUpload={async (file: File, _fieldName: any) => {
                    const fileUrl = await uploadFile(file, 'category');
                    return fileUrl;
                }}
            />

        </div>
    );
}
