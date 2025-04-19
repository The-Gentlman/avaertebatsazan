"use client";
import { ProductType } from "@/types";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
    FiShoppingCart,
    FiExternalLink,
    FiActivity,
    FiStar,
} from "react-icons/fi";

interface SelectedProductProps {
    product: ProductType;
}

const SelectedProduct: React.FC<SelectedProductProps> = ({ product }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);
    useEffect(() => {
        if (!product.images || product.images.length <= 1) return;

        const interval = setInterval(() => {
            if (!isHovering) {
                setCurrentImageIndex((prev) =>
                    prev === product.images.length - 1 ? 0 : prev + 1
                );
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [product.images, isHovering]);

    return (
        <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-gray-100 px-4 py-16">
            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-blue-100 opacity-30"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-cyan-100 opacity-40"></div>

                {/* Product Image with Gallery */}
                <div
                    className="relative w-full aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-md"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    {/* Main Image */}
                    <div className="relative w-full h-full">
                        <Image
                            src={
                                product.images[currentImageIndex] ||
                                "/images/NotFound.jpg"
                            }
                            alt={product.name || "Default Product"}
                            fill
                            className="object-contain p-4 transition-all duration-500"
                            sizes="(min-width: 768px) 50vw, 100vw"
                        />
                    </div>

                    {/* Image thumbnails */}
                    {product.images && product.images.length > 1 && (
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                            {product.images.map((_, idx) => (
                                <button
                                    key={idx}
                                    className={`w-3 h-3 rounded-full ${
                                        currentImageIndex === idx
                                            ? "bg-blue-500"
                                            : "bg-gray-300"
                                    }`}
                                    onClick={() => setCurrentImageIndex(idx)}
                                />
                            ))}
                        </div>
                    )}

                    {/* Explosion-proof badge */}
                    <div className="absolute top-4 left-4 bg-red-600 text-white rounded-full px-3 py-1 text-sm font-bold shadow-lg rotate-3 flex items-center gap-1">
                        <FiActivity size={16} className="animate-pulse" />
                        <span className="rtl:font-arabic">ضدانفجار</span>
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <div className="flex items-center mb-2">
                        <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            محصول منتخب
                        </span>
                        <div className="flex items-center ml-3">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <FiStar
                                    key={star}
                                    size={16}
                                    className="text-yellow-400 fill-yellow-400"
                                />
                            ))}
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                        <span>{product.name}</span>
                        <span className="mx-2 text-blue-600 rtl:font-arabic">
                            | ضدانفجار
                        </span>
                        <span>Walkie Talkie</span>
                    </h1>

                    <h2 className="text-sm font-medium text-gray-600 mb-4">
                        {product.title}
                    </h2>

                    <div className="bg-gray-50 p-4 rounded-xl mb-6">
                        <p className="text-gray-700 leading-relaxed line-clamp-3">
                            {product.description}
                        </p>
                    </div>

                    <div className="flex gap-4 mt-4">
                        <Link
                            href={`/products/${product.id}`}
                            target="_blank"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all duration-300 hover:translate-y-1"
                        >
                            <FiExternalLink size={18} />
                            مشاهده محصول
                        </Link>
                    </div>

                    <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-4">
                        <h3 className="font-semibold text-blue-800 mb-2">
                            ویژگی های خاص
                        </h3>
                        <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-gray-700">
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                ضد انفجار
                            </li>
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                شعاع زیاد
                            </li>
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                طراحی مقاوم
                            </li>
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                ضد آب
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SelectedProduct;
