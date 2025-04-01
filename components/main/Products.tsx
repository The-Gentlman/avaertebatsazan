/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import { Button, Card, Carousel, Typography } from "antd";
import Image from "next/image";
import { ProductType } from "@/types";

const { Paragraph } = Typography;


interface BlogCarouselProps {
    products: ProductType[];
}

const BlogCarousel: React.FC<BlogCarouselProps> = ({ products }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [itemsPerSlide, setItemsPerSlide] = useState(3);
    const carouselRef = useRef<any>(null);
    const ImageAPI = process.env.NEXT_PUBLIC_URL;


    useEffect(() => {
        const updateItemsPerSlide = () => {
            setItemsPerSlide(window.innerWidth < 768 ? 1 : 3);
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

    if (!products || products.length === 0) return <p>محصولی بارگذاری نشده است.</p>;

    return (
        <section className="w-full max-h-[600px] py-36">
            <div className="max-w-7xl mx-auto px-4">
                <h1 className="text-center text-2xl mb-6 text-gray-800">
                    محصولات
                </h1>
                <div className="relative">
                    <Carousel
                        ref={carouselRef}
                        dots={false}
                        className="overflow-hidden"
                        draggable
                    >
                        {groupedProducts.map((group, index) => (
                            <div
                                key={index}
                                className="flex justify-center gap-4 text-center"
                            >
                                {group.map((product) => (
                                    <Card
                                        key={product.id}
                                        hoverable
                                        className={`${itemsPerSlide === 1
                                            ? "w-full"
                                            : "w-80"
                                            }`}
                                        cover={
                                            <Image
                                                src={ImageAPI + product.image}
                                                alt={product.name}
                                                width={300}
                                                height={200}
                                                className="object-contain"
                                            />
                                        }
                                    >
                                        <Card.Meta
                                            title={product.name}
                                            description={
                                                <div className="text-center">
                                                    <Paragraph
                                                        ellipsis={{ rows: 2 }}
                                                    >
                                                        {product.description}
                                                    </Paragraph>
                                                    <hr className="w-1/2" />
                                                    <p className="text-blue-600 font-bold">
                                                        {new Intl.NumberFormat(
                                                            "en-US"
                                                        ).format(product.price)}
                                                    </p>
                                                </div>
                                            }
                                        />
                                    </Card>
                                ))}
                            </div>
                        ))}
                    </Carousel>
                    <Button
                        shape="circle"
                        icon={<FiChevronLeft />}
                        className="absolute left-[9%] top-1/2  z-10"
                        onClick={prevSlide}
                    />
                    <Button
                        shape="circle"
                        icon={<FiChevronRight />}
                        className="absolute right-[9%] top-1/2 z-10"
                        onClick={nextSlide}
                    />
                    <Button
                        shape="circle"
                        icon={isPlaying ? <FiPause /> : <FiPlay />}
                        className="absolute right-[12%]"
                        onClick={toggleAutoplay}
                    />
                </div>
            </div>
        </section>
    );
};

export default BlogCarousel;
