"use client";
import React from "react";
import Image from "next/image";
import { Button, Skeleton } from "antd";
import { CategoryType } from "@/types";

// Type definition for the product categories
interface ProductDetailsProps {
    categories: CategoryType[];
}
const ProductDetails: React.FC<ProductDetailsProps> = ({ categories }) => {
    const FileAPI = process.env.NEXT_PUBLIC_URL || "";
    if (!categories || categories.length === 0)
        return <p className="text-center">دسته بندی وجود ندارد.</p>;
    const product = {
        image: "/images/main_page/test.jpg",
        title: "برای دیدن محصولات ما بر روی دکمه زیر کلیک کنید"
    };
    const fallbackImage = "/images/main_page/test.jpg";

    return (
        <section className="w-full bg-white my-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="overflow-hidden shadow-lg">
                    <Image
                        src={product?.image || fallbackImage}
                        alt={product?.title || "Fallback Image"}
                        width={1640}
                        height={1640}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="flex flex-col text-center md:text-right">
                    <h1 className="text-lg md:text-xl lg:text-2xl font-bold my-8 text-gray-700">
                        برای بازدید محصولات، دسته‌بندی مورد نظر خود را انتخاب
                        کنید.
                    </h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-8">
                        {categories ? (
                            categories.map((category) => (
                                <div
                                    key={category.id}
                                    className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 transition-transform duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <h3 className="text-xl font-semibold text-black mb-4 text-center h-12 p-5">
                                        {category.name}
                                    </h3>
                                    <div className="flex justify-center items-center w-full h-24 rounded-full border border-gray-100">
                                        <Image
                                            src={category.image ? `${FileAPI}${category.image}` : "/images/main_page/test.jpg"}
                                            alt={category.name}
                                            width={1000}
                                            height={1000}
                                            className="object-contain rounded-2xl h-full w-full"
                                        />
                                    </div>
                                    <div className="flex justify-center mt-4">
                                        <Button
                                            type="primary"
                                            shape="round"
                                            href="#"
                                            className="bg-gradient-to-r from-blue-500 to-blue-700 border-none hover:from-blue-600 hover:to-blue-800 text-white"
                                        >
                                            باز کردن
                                        </Button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-1 md:col-span-2 lg:col-span-3">
                                <Skeleton active paragraph={{ rows: 1 }} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetails;
