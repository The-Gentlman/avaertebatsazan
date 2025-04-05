"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Spin } from "antd";
import { AiFillCaretRight, AiFillCaretLeft } from "react-icons/ai";

const TopSlider = () => {
    const slides = [
        {
            image: "/images/main_page/top_slider/factories.jpg",
            title: "کاربرد در کارخانه‌ها",
            description:
                "واکی‌تاکی‌ها ابزاری ضروری برای ارتباط سریع و هماهنگی بین کارکنان در محیط‌های صنعتی هستند.",
        },
        {
            image: "/images/main_page/top_slider/fire.jpg",
            title: "کاربرد در عملیات آتش‌نشانی",
            description:
                "برای برقراری ارتباط فوری و هماهنگی تیم‌ها در شرایط اضطراری و مقابله با آتش.",
        },
        {
            image: "/images/main_page/top_slider/mountain.jpg",
            title: "کاربرد در طبیعت‌گردی و ماجراجویی",
            description:
                "جهت برقراری ارتباط در مناطق دورافتاده و حفظ ایمنی در هنگام کاوش در طبیعت.",
        },
        {
            image: "/images/main_page/top_slider/police.jpg",
            title: "کاربرد در نیروهای نظامی و انتظامی",
            description:
                "برای هماهنگی مأموریت‌ها و ارتباط امن در عملیات‌های حساس.",
        },
        {
            image: "/images/main_page/top_slider/security.jpg",
            title: "کاربرد در نیروهای امنیتی",
            description:
                "ایجاد ارتباط سریع و کارآمد برای تأمین امنیت در محیط‌های عمومی.",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [loadingStates, setLoadingStates] = useState<boolean[]>(
        new Array(slides.length).fill(true)
    );

    // Auto Slide
    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    const handleImageLoad = (index: number) => {
        setLoadingStates((prevStates) => {
            const newStates = [...prevStates];
            newStates[index] = false;
            return newStates;
        });
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
    };

    const handlePrev = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? slides.length - 1 : prevIndex - 1
        );
    };

    return (
        <div className="relative h-screen w-full overflow-hidden cursor-default">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${index === currentIndex ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <div className="relative h-full w-full">
                        {loadingStates[index] && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <Spin size="large" />
                            </div>
                        )}
                        <Image
                            src={slide.image}
                            alt={slide.title}
                            layout="fill"
                            objectFit="cover"
                            objectPosition="center"
                            onLoad={() => handleImageLoad(index)}
                        />
                        <div className="absolute inset-0 bg-black/50" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                            <h1
                                className={`mb-4 transform text-5xl font-bold text-white transition-all duration-700 ${index === currentIndex
                                    ? "translate-y-0 opacity-100"
                                    : "-translate-y-4 opacity-0"
                                    }`}
                            >
                                {slide.title}
                            </h1>
                            <p
                                className={`transform text-xl text-white transition-all delay-200 duration-700 ${index === currentIndex
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-4 opacity-0"
                                    }`}
                            >
                                {slide.description}
                            </p>
                        </div>
                    </div>
                </div>
            ))}

            {/* Dot Navigation */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 transform space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${index === currentIndex
                            ? "bg-white w-4"
                            : "bg-white/50"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Prev / Next Buttons */}
            <button
                onClick={handlePrev}
                className="absolute left-4 lg:top-1/2 top-[85%] z-10 -translate-y-1/2 transform bg-black/50 p-3 rounded-full text-white hover:bg-black/70 transition"
                aria-label="Previous slide"
            >
                <AiFillCaretLeft className="w-7 h-7" />
            </button>

            <button
                onClick={handleNext}
                className="absolute right-4 lg:top-1/2 top-[85%] z-10 -translate-y-1/2 transform bg-black/50 p-3 rounded-full text-white hover:bg-black/70 transition"
                aria-label="Next slide"
            >
                <AiFillCaretRight className="w-7 h-7" />
            </button>
        </div>
    );
};

export default TopSlider;
