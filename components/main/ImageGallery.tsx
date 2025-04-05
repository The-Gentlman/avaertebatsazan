"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

const ImageGallery = () => {
    const images = [
        {
            src: "/images/main_page/dm4601e.jpg",
            alt: "DM-4601e",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/icm73.png",
            alt: "ICM-73",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/motoroladp4801e.jpg",
            alt: "DP-4801e",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/dp4401ex.jpg",
            alt: "DP-4401ex",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/slr5500.jpg",
            alt: "SLR-5500",
            width: 150,
            height: 400
        }
    ];

    // For gallery scroll functionality
    const scrollContainerRef = useRef(null);
    const [showScrollButtons, setShowScrollButtons] = useState(false);

    useEffect(() => {
        const checkScrollWidth = () => {
            if (scrollContainerRef.current) {
                const { scrollWidth, clientWidth } = scrollContainerRef.current;
                setShowScrollButtons(scrollWidth > clientWidth);
            }
        };

        // Run immediately and after images might have loaded
        checkScrollWidth();
        window.addEventListener('resize', checkScrollWidth);
        window.addEventListener('load', checkScrollWidth);

        // Cleanup
        return () => {
            window.removeEventListener('resize', checkScrollWidth);
            window.removeEventListener('load', checkScrollWidth);
        };
    }, []);

    const scroll = (direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === 'left' ? -200 : 200;
            scrollContainerRef.current.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="py-24 bg-gradient-to-b bg-transparent">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">
                        چرا از بين دارندگان پروانه تجهيزات راديويى شركت آوا ارتباط سازان را انتخاب كنيم ؟
                    </h2>
                    <p className="text-gray-600">
                        شما با خريد تجهيزات راديويى اصلى و اورجينال امنيت - آرامش واطمينان خاطر را همراه خود خواهيد داشت . افتخار مى كنيم كه ساليان سال در كنار شماييم.
                    </p>
                </div>

                <div className="relative max-w-6xl mx-auto">
                    {/* Desktop view: Grid layout */}
                    <div className="hidden lg:grid grid-cols-5 gap-8 px-4">
                        {images.map((image, index) => (
                            <div key={index} className="flex justify-center">
                                <div className="relative overflow-hidden group">
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        width={image.width}
                                        height={image.height}
                                        className="object-contain transition-all duration-500 ease-in-out group-hover:scale-105 filter"
                                        style={{
                                            height: '300px',
                                            width: 'auto',
                                            maxWidth: '200px'
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:rounded-b-lg rounded-b-lg">
                                        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
                                            {image.alt}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile view: Scrollable layout */}
                    <div className="lg:hidden relative">
                        {showScrollButtons && (
                            <>
                                <button
                                    onClick={() => scroll('left')}
                                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-md focus:outline-none"
                                    aria-label="Scroll left"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => scroll('right')}
                                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-md focus:outline-none "
                                    aria-label="Scroll right"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </>
                        )}

                        <div
                            ref={scrollContainerRef}
                            className="flex overflow-x-auto pb-8 pt-4 px-10 scrollbar-hide snap-x snap-mandatory"
                            style={{
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                                WebkitOverflowScrolling: 'touch'
                            }}
                        >
                            {images.map((image, index) => (
                                <div
                                    key={index}
                                    className="flex-none snap-center mx-4 w-auto"
                                >
                                    <div className="relative overflow-hidden group rounded-b-lg">
                                        <Image
                                            src={image.src}
                                            alt={image.alt}
                                            width={image.width}
                                            height={image.height}
                                            className="object-contain transition-all duration-500 filter"
                                            style={{
                                                height: '250px',
                                                width: 'auto',
                                                maxWidth: '150px'
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:rounded-b-lg rounded-b-lg">
                                            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
                                                {image.alt}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImageGallery;