import React from "react";
import Image from "next/image";
import FeaturesSection from "@/components/main/FeaturesSection";
import ImageGallery from "@/components/main/ImageGallery";
import LogoCarousel from "@/components/main/LogoCarousel";
import OurTechnologies from "@/components/main/OutTech";
import BlogCarousel from "@/components/main/Products";
import TopSlider from "@/components/main/Top-Slider";
import { Divider } from "antd";
import { unstable_noStore as noStore } from "next/cache";
import prisma from "@/lib/prisma";
import { ProductType } from "@/types";
import FinalCTA from "@/components/main/special";
import BlogList from "@/components/Blogs/BlogComt";
import SelectedProduct from "@/components/main/SelectedProduct";

export default async function Home() {
    noStore();
    const products: ProductType[] = await prisma.product.findMany({
        take: 12,
    });
    const DP4401EX = await prisma.product.findUnique({
        where: {
            id: 8,
        },
    });
    return (
        <section>
            <TopSlider />
            <ImageGallery />
            <div className="w-9/12 mx-auto">
                <Divider />
            </div>
            <FeaturesSection />
            <SelectedProduct product={DP4401EX} />
            <Image
                src="/images/main_page/seperator.jpg"
                alt="Walkie Talkie"
                width={100000}
                height={200000}
                objectFit="cover"
                objectPosition="right"
                className="w-full h-1/2"
            />
            <LogoCarousel />
            <BlogCarousel products={products} />
            <div className="w-9/12 mx-auto">
                <Divider />
            </div>
            <OurTechnologies />
            <BlogList />

            <FinalCTA />
        </section>
    );
}
