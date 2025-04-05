// components/ProductToolbar.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input, Select } from "antd";
import { useState } from "react";

const { Option } = Select;

interface ProductToolbarProps {
    brands: (string | null)[];
    categories: { id: string; nameFa: string }[];
}


export default function ProductToolbar({ brands, categories }: ProductToolbarProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [sort, setSort] = useState(searchParams.get("sort") || "");
    const [brand, setBrand] = useState(searchParams.get("brand") || "");
    const [category, setCategory] = useState(searchParams.get("category") || "");

    const updateQuery = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`?${params.toString()}`);
    };
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Input.Search
                placeholder="جستجو بر اساس نام، عنوان یا نوع"
                allowClear
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onSearch={(value) => updateQuery("search", value)}
                className="w-full"
            />

            <Select
                placeholder="مرتب‌سازی"
                value={sort || undefined}
                onChange={(value) => updateQuery("sort", value)}
                allowClear
                className="w-full"
            >
                <Option value="id">شناسه</Option>
                <Option value="price">قیمت</Option>
                <Option value="createdAt">تاریخ ایجاد</Option>
                <Option value="updatedAt">تاریخ بروزرسانی</Option>
            </Select>

            <Select
                placeholder="برند"
                value={brand || undefined}
                onChange={(value) => updateQuery("brand", value)}
                allowClear
                className="w-full"
            >
                {brands.map((b) => (
                    <Option key={b} value={b}>
                        {b}
                    </Option>
                ))}
            </Select>

            <Select
                placeholder="دسته‌بندی"
                value={category || undefined}
                onChange={(value) => updateQuery("category", value)}
                allowClear
                className="w-full"
            >
                {categories.map((cat) => (
                    <Option key={cat.id} value={cat.id}>
                        {cat.nameFa}
                    </Option>
                ))}
            </Select>
        </div>
    );
}