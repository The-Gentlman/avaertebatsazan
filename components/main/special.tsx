"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button, Skeleton, Typography } from "antd";
import { FiGrid, FiPackage } from "react-icons/fi";
import { CategoryType } from "@/types";
import { useRouter } from "next/navigation";

const { Title, Paragraph } = Typography;

interface ProductDetailsProps {
    categories: CategoryType[];
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ categories }) => {
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
    const fallbackImage = "/images/main_page/test.jpg";
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleClick = () => {
        setLoading(true);
        router.push("/products");
    };
    if (!categories || categories.length === 0)
        return (
            <div className="flex justify-center items-center min-h-[300px] bg-gray-100">
                <div className="text-center p-8 bg-white rounded-lg shadow-md">
                    <FiPackage className="text-gray-400 w-16 h-16 mx-auto mb-4" />
                    <p className="text-gray-600 text-lg">دسته بندی وجود ندارد.</p>
                </div>
            </div>
        );

    return (
        <section className="w-full bg-gradient-to-b from-gray-50 to-gray-100 py-16">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-12">
                    <Title level={2} className="inline-flex items-center gap-2 !text-3xl font-bold">
                        <FiGrid className="text-blue-600" />
                        دسته بندی محصولات
                    </Title>
                    <div className="w-24 h-1 bg-blue-600 mx-auto my-4"></div>
                    <Paragraph className="max-w-2xl mx-auto text-gray-600">
                        محصولات ما در دسته‌بندی‌های مختلف برای پاسخگویی به نیازهای متنوع شما طراحی شده‌اند
                    </Paragraph>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Featured Image */}
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl order-2 lg:order-1">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                        <Image
                            src={fallbackImage}
                            alt="دسته بندی محصولات"
                            width={1640}
                            height={1640}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                            <h2 className="text-white text-2xl font-bold mb-4">
                                برای دیدن محصولات ما بر روی دکمه زیر کلیک کنید
                            </h2>
                            <Button
                                type="primary"
                                size="large"
                                className="bg-blue-600 hover:bg-blue-700"
                                onClick={() => router.push("/products")}
                            >
                                مشاهده همه محصولات
                            </Button>
                        </div>
                    </div>

                    {/* Right side - Categories Grid */}
                    <div className="order-1 lg:order-2">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {categories ? (
                                categories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="group"
                                        onMouseEnter={() => setHoveredCategory(category.id)}
                                        onMouseLeave={() => setHoveredCategory(null)}
                                    >
                                        <div className={`
                                            relative bg-white rounded-xl overflow-hidden shadow-md
                                            transition-all duration-300 h-48
                                            ${hoveredCategory === category.id ? 'shadow-xl scale-105' : ''}
                                        `}>
                                            {/* Background Overlay */}
                                            <div className={`
                                                absolute inset-0 bg-gradient-to-t from-gray-200/90 to-gray-100/20 backdrop-blur-2xl
                                                transition-opacity duration-300
                                                ${hoveredCategory === category.id ? 'opacity-90' : 'opacity-0'}
                                                z-10
                                            `}></div>

                                            {/* Image */}
                                            <div className="absolute inset-0 flex items-center justify-center p-4 z-0">
                                                <Image
                                                    src={category.image ? `${category.image}` : fallbackImage}
                                                    alt={category.name}
                                                    width={200}
                                                    height={200}
                                                    className="object-contain max-h-32"
                                                />
                                            </div>

                                            {/* Category Name */}
                                            <div className={`
                                                absolute bottom-0 inset-x-0 p-3 bg-white/90
                                                border-t border-gray-100 z-20
                                                transition-transform duration-300
                                                ${hoveredCategory === category.id ? 'translate-y-full' : ''}
                                            `}>
                                                <h3 className="text-center font-medium truncate">
                                                    {category.nameFa}
                                                </h3>
                                            </div>

                                            {/* Hover Content */}
                                            <div className={`
                                                absolute inset-0 flex flex-col items-center justify-center p-4
                                                opacity-0 transition-opacity duration-300 z-20
                                                ${hoveredCategory === category.id ? 'opacity-100' : ''}
                                            `}>
                                                <h3 className="text-white text-lg font-bold mb-2 text-center">
                                                    {category.nameFa}
                                                </h3>
                                                <Button
                                                    type="primary"
                                                    size="large"
                                                    className="bg-blue-600 hover:bg-blue-700 "
                                                    onClick={handleClick}
                                                    loading={loading}
                                                >
                                                    مشاهده همه محصولات
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                Array(6).fill(0).map((_, index) => (
                                    <div key={index} className="bg-white rounded-xl p-4 shadow-md h-48">
                                        <Skeleton active paragraph={{ rows: 1 }} />
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetails;