"use client";

import { Pagination } from "antd";
import { useRouter, useSearchParams } from "next/navigation";

interface PaginationControlProps {
    currentPage: number;
    totalItems: number;
    pageSize: number;
    searchParams: {
        category?: string;
        brand?: string;
        sort?: string;
        search?: string;
        page?: string;
    };
}

export default function PaginationControl({
    currentPage,
    totalItems,
    pageSize,
    searchParams,
}: PaginationControlProps) {
    const router = useRouter();
    const params = useSearchParams();

    const handlePageChange = (page: number) => {
        const updatedParams = new URLSearchParams();

        for (const [key, value] of Array.from(params.entries())) {
            if (key !== "page") {
                updatedParams.set(key, value);
            }
        }

        if (searchParams.category)
            updatedParams.set("category", searchParams.category);
        if (searchParams.brand) updatedParams.set("brand", searchParams.brand);
        if (searchParams.sort) updatedParams.set("sort", searchParams.sort);
        if (searchParams.search)
            updatedParams.set("search", searchParams.search);

        updatedParams.set("page", page.toString());

        router.push(`/products?${updatedParams.toString()}`);
    };

    return (
        <Pagination
            current={currentPage}
            total={totalItems}
            pageSize={pageSize}
            onChange={handlePageChange}
            showSizeChanger={false}
            className="rtl:dir-rtl"
        />
    );
}
