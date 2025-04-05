/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import {
    FiRadio,
    FiTool,
    FiSettings,
    FiWifi,
    FiAperture,
    FiTrendingUp,
    FiDatabase,
    FiCode
} from "react-icons/fi";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { Typography } from "antd";

const { Title } = Typography;

const featuresData = [
    {
        name: "طراحی شبکه های رادیویی",
        features: [
            { icon: FiWifi, title: "شبکه های رادیویی ساده" },
            { icon: FiRadio, title: "شبکه های ترانک" },
            { icon: FiAperture, title: "شبکه های مختلط" },
            { icon: FiTrendingUp, title: "ادغام شبکه های مختلف " }
        ],
        image: "/images/services/service1.jpg"
    },
    {
        name: "نظارت بر اجرای شبکه های رادیویی",
        features: [
            { icon: FiSettings, title: "نظارت بر پروژه های درون و برون شهری" },
            { icon: FiTool, title: "پیگیری تمامی مراحل نصب و راه اندازی" }
        ],
        image: "/images/services/service2.jpg"
    },
    {
        name: "نصب و راه اندازی شبکه های رادیویی",
        features: [
            { icon: FiRadio, title: "نصب ایستگاههای ثابت و تکرار کننده" },
            {
                icon: FiDatabase,
                title: "برنامه ریزی و گروه بندی شبکه های رادیویی آنالوگ "
            },
            {
                icon: FiCode,
                title: "برنامه ریزی و گروه بندی شبکه های رادیویی دیجیتال"
            },
            {
                icon: FiSettings,
                title: "نصب دکل های خوایستا ، مونوپل و مهاردار "
            }
        ],
        image: "/images/services/service3.jpg"
    },
    {
        name: "بهینه سازی و رفع ایرادات شبکه های رادیویی ",
        features: [
            { icon: FiTool, title: "بررسی و رفع ایرادات فنی " },
            { icon: FiCode, title: "بررسی و رفع ایرادات نرم افزاری " }
        ],
        image: "/images/services/service4.jpg"
    },
    {
        name: "تعمیرات",
        features: [
            { icon: FiTool, title: "تعمیرات شبکه های رادیویی" },
            { icon: FiSettings, title: "تعمیرات بیسیم و دیسک های رادیویی" }
        ],
        image: "/images/services/service5.jpg"
    }
];

const OurTechnologies = () => {
    return (
        <section className="w-full flex items-center justify-center py-32 overflow-hidden">
            <div
                className="space-y-8 p-4 md:p-6 max-w-6xl text-right"
                dir="rtl"
            >
                <div className="text-center mb-12">
                    <Title level={2} className="text-gray-800 mb-2 !text-3xl font-bold">
                        خدمات شرکت
                    </Title>
                    <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        مجموعه ای از بهترین محصولات ما با کیفیت بالا و قیمت مناسب
                    </p>
                </div>

                {featuresData.map((app, index) => (
                    <AnimatedFeature
                        key={app.name}
                        app={app}
                        reverse={index % 2 !== 0}
                    />
                ))}
            </div>
        </section>
    );
};

const AnimatedFeature = ({ app, reverse }: { app: any; reverse: boolean }) => {
    const { ref, inView } = useInView({
        triggerOnce: false,
        threshold: 0.1
    });

    const variants = {
        hidden: { opacity: 0, x: reverse ? 100 : -100 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={variants}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`relative flex flex-col md:flex-row overflow-hidden ${reverse ? "md:flex-row-reverse" : "md:flex-row"
                } items-center gap-4 md:gap-6 mb-8`}
        >
            <Image
                src={app.image}
                alt={app.name}
                height={300}
                width={300}
                className="w-full md:w-1/3 rounded-3xl shadow-lg object-cover"
            />
            <div className="w-full md:w-2/3 space-y-4 text-center md:text-right">
                <h3 className="text-lg md:text-xl font-bold text-gray-700">
                    {app.name}
                </h3>
                <div className="space-y-2">
                    {app.features.map((feature: any) => (
                        <div
                            key={feature.title}
                            className="flex items-start gap-2"
                        >
                            <feature.icon className="text-xl text-indigo-500" />
                            <div>
                                <h4 className="text-sm font-semibold text-gray-700">
                                    {feature.title}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default OurTechnologies;
