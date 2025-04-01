"use client";
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useState, useEffect } from "react";
import { Spin } from "antd";
import { motion } from "framer-motion";
import Image from "next/image";

const CompanyLogoData: Array<{ src: string; alt: string }> = [
    { src: "/images/clients_logo/bank.png", alt: "bank pasargar" },
    { src: "/images/clients_logo/helal.png", alt: "helal ahmar" },
    { src: "/images/clients_logo/ik.png", alt: "iran khodro" },
    { src: "/images/clients_logo/Mapna.png", alt: "mapna" },
    { src: "/images/clients_logo/nioc.png", alt: "naft iran" },
    { src: "/images/clients_logo/saipa.png", alt: "saipa" },
    { src: "/images/clients_logo/sapco.png", alt: "sapco" },
    { src: "/images/clients_logo/jam.png", alt: "jam" },
    { src: "/images/clients_logo/kavianlogo.png", alt: "kavian" },
    { src: "/images/clients_logo/aria_sasol.png", alt: "aria sasol" },
    { src: "/images/clients_logo/smhi.png", alt: "smhi" },
    { src: "/images/clients_logo/shz.png", alt: "shz" }
];

const LogoCarousel = () => {
    const [loading, setLoading] = useState(true);
    const duplicatedData = [
        ...CompanyLogoData,
        ...CompanyLogoData,
        ...CompanyLogoData,
        ...CompanyLogoData,
        ...CompanyLogoData,
        ...CompanyLogoData,
        ...CompanyLogoData,
        ...CompanyLogoData
    ];

    // Preload all images
    useEffect(() => {
        const handleAllImagesLoaded = async () => {
            const imagePromises = duplicatedData.map(
                (logo) =>
                    new Promise<void>((resolve, reject) => {
                        const img = document.createElement("img");
                        img.src = logo.src;
                        img.onload = () => resolve();
                        img.onerror = () => reject();
                    })
            );
            await Promise.all(imagePromises).catch(console.error);
            setLoading(false);
        };

        handleAllImagesLoaded();
    }, [duplicatedData]);

    return (
        <section className="relative w-full overflow-hidden bg-white py-12">
            <div className="text-center pb-14 text-gray-800">
                <h1 className="font-weight-[600] font-bold text-3xl">
                    مشتریان ما
                </h1>
            </div>
            <Spin spinning={loading}>
                <div className="absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />
                <div className="flex w-full overflow-hidden">
                    <motion.div
                        className="flex gap-8"
                        style={{ whiteSpace: "nowrap" }}
                        animate={{
                            x: ["0%", "100%"]
                        }}
                        transition={{
                            ease: "linear",
                            duration: 1200,
                            repeat: Infinity
                        }}
                    >
                        {duplicatedData.map((logo, index) => (
                            <div
                                key={`${logo.alt}-${index}`}
                                className="flex-none"
                            >
                                <Image
                                    src={logo.src}
                                    alt={logo.alt}
                                    width={100}
                                    height={100}
                                    className="h-16 w-auto"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </Spin>
        </section>
    );
};

export default LogoCarousel;
