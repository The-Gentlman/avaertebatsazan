/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import {
    FiChevronLeft,
    FiChevronRight,
    FiPause,
    FiPlay,
    FiShoppingCart,
} from "react-icons/fi";
import { Button, Card, Carousel, Typography, Badge, Tooltip } from "antd";
import Image from "next/image";
import { ProductType } from "@/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHeaders } from "../ui/Headers";

const { Paragraph, Title } = Typography;

interface BlogCarouselProps {
    products: ProductType[];
}

const BlogCarousel: React.FC<BlogCarouselProps> = ({ products }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [itemsPerSlide, setItemsPerSlide] = useState(3);
    const carouselRef = useRef<any>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleClick = () => {
        setLoading(true);
        router.push("/products");
    };
    useEffect(() => {
        const updateItemsPerSlide = () => {
            if (window.innerWidth < 640) {
                setItemsPerSlide(1);
            } else if (window.innerWidth < 1024) {
                setItemsPerSlide(2);
            } else {
                setItemsPerSlide(3);
            }
        };
        updateItemsPerSlide();
        window.addEventListener("resize", updateItemsPerSlide);
        return () => window.removeEventListener("resize", updateItemsPerSlide);
    }, []);

    const chunkProducts = (arr: ProductType[], chunkSize: number) => {
        const chunks: ProductType[][] = [];
        for (let i = 0; i < arr.length; i += chunkSize) {
            chunks.push(arr.slice(i, i + chunkSize));
        }
        return chunks;
    };

    const groupedProducts = products
        ? chunkProducts(products, itemsPerSlide)
        : [];

    const nextSlide = useCallback(() => {
        if (carouselRef.current) {
            carouselRef.current.next();
        }
    }, []);

    const prevSlide = useCallback(() => {
        if (carouselRef.current) {
            carouselRef.current.prev();
        }
    }, []);

    const toggleAutoplay = () => {
        setIsPlaying(!isPlaying);
    };

    useEffect(() => {
        let interval: NodeJS.Timeout | undefined;
        if (isPlaying) {
            interval = setInterval(() => {
                if (carouselRef.current) {
                    carouselRef.current.next();
                }
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [isPlaying]);

    if (!products || products.length === 0)
        return <p>محصولی بارگذاری نشده است.</p>;

    return (
        <section className="w-full py-16 bg-gradient-to-b from-blue-50/70 to-gray-100/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-2">
                    <PageHeaders title="محصولات ویژه" />
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        مجموعه ای از بهترین محصولات ما با کیفیت بالا و قیمت
                        مناسب
                    </p>
                </div>

                <div className="relative px-8">
                    <Carousel
                        ref={carouselRef}
                        dots={false}
                        className="overflow-hidden"
                        draggable
                        effect="fade"
                    >
                        {groupedProducts.map((group, index) => (
                            <div key={index}>
                                <div className="flex flex-row justify-center gap-6 py-12">
                                    {group.map((product) => (
                                        <Badge.Ribbon
                                            text="جدید"
                                            color="blue"
                                            key={product.id}
                                        >
                                            <Link
                                                href={`/products/${product.id}`}
                                            >
                                                <Card
                                                    hoverable
                                                    className={`
                                                    ${
                                                        itemsPerSlide === 1
                                                            ? "w-full"
                                                            : itemsPerSlide ===
                                                              2
                                                            ? "w-80"
                                                            : "w-72"
                                                    }
                                                    shadow-md hover:shadow-xl transition-all duration-300
                                                    overflow-hidden rounded-lg border-0
                                                    h-full flex flex-col
                                                `}
                                                    cover={
                                                        <div className="relative overflow-hidden h-60 flex items-center justify-center">
                                                            {product.images &&
                                                            product.images
                                                                .length > 0 ? (
                                                                <div className="w-full h-full relative">
                                                                    <Image
                                                                        src={
                                                                            product
                                                                                .images[0]
                                                                        }
                                                                        alt={
                                                                            product.name ||
                                                                            "محصول"
                                                                        }
                                                                        layout="fill"
                                                                        objectFit="contain"
                                                                        className="p-4 hover:scale-105 transition-transform duration-300"
                                                                    />
                                                                </div>
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                                    تصویر موجود
                                                                    نیست
                                                                </div>
                                                            )}
                                                        </div>
                                                    }
                                                    actions={[
                                                        <Tooltip
                                                            title={
                                                                product.price >
                                                                0
                                                                    ? "افزودن به سبد خرید"
                                                                    : "تماس بگیرید"
                                                            }
                                                            key="add-to-cart"
                                                        >
                                                            <Button
                                                                type="primary"
                                                                shape="round"
                                                                className="font-samim"
                                                                icon={
                                                                    <FiShoppingCart />
                                                                }
                                                            >
                                                                {product.price >
                                                                0
                                                                    ? "افزودن به سبد"
                                                                    : "تماس بگیرید"}
                                                            </Button>
                                                        </Tooltip>,
                                                    ]}
                                                >
                                                    <div className="flex flex-col flex-grow">
                                                        <Card.Meta
                                                            title={
                                                                <Title
                                                                    level={4}
                                                                    className="!text-lg text-center mb-2 h-12 flex items-center justify-center"
                                                                >
                                                                    {product.name ||
                                                                        "بدون نام"}
                                                                </Title>
                                                            }
                                                            description={
                                                                <div className="text-center min-h-16 flex flex-col justify-between">
                                                                    <Paragraph
                                                                        ellipsis={{
                                                                            rows: 2,
                                                                        }}
                                                                        className="text-black text-sm flex-grow min-h-16"
                                                                    >
                                                                        {
                                                                            product.title
                                                                        }
                                                                    </Paragraph>
                                                                    {product.price !==
                                                                        undefined && (
                                                                        <div className="mt-2">
                                                                            <div className="h-px w-2/3 bg-gray-200 my-2 mx-auto"></div>
                                                                            <p className="text-blue-600 text-lg font-bold font-samim">
                                                                                {product.price >
                                                                                0
                                                                                    ? `${new Intl.NumberFormat(
                                                                                          "en-US"
                                                                                      ).format(
                                                                                          product.price
                                                                                      )} تومان`
                                                                                    : "برای اطلاعات بیشتر تماس بگیرید"}
                                                                            </p>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            }
                                                        />
                                                    </div>
                                                </Card>
                                            </Link>
                                        </Badge.Ribbon>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </Carousel>

                    <Button
                        type="primary"
                        shape="circle"
                        size="large"
                        icon={<FiChevronLeft size={20} />}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 shadow-lg !bg-white !text-blue-600 hover:!bg-blue-50"
                        onClick={prevSlide}
                    />
                    <Button
                        type="primary"
                        shape="circle"
                        size="large"
                        icon={<FiChevronRight size={20} />}
                        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 shadow-lg !bg-white !text-blue-600 hover:!bg-blue-50"
                        onClick={nextSlide}
                    />

                    <div className="flex justify-center mt-1">
                        <Button
                            type="default"
                            shape="round"
                            icon={isPlaying ? <FiPause /> : <FiPlay />}
                            onClick={toggleAutoplay}
                            className="mx-2"
                        >
                            {isPlaying ? "توقف" : "پخش"}
                        </Button>
                    </div>
                </div>

                <div className="flex justify-center mt-4">
                    <Button
                        type="primary"
                        size="large"
                        className="px-8"
                        onClick={handleClick}
                        loading={loading}
                    >
                        مشاهده همه محصولات
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default BlogCarousel;
