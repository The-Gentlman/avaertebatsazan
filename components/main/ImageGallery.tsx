import React from "react";
import Image from "next/image";
const ImageGallery = () => {
    const images = [
        {
            src: "/images/main_page/dm4601e.jpg",
            alt: "dm4601e",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/icm73.png",
            alt: "icm73",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/motoroladp4801e.jpg",
            alt: "motoroladp4801e",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/dp4401ex.jpg",
            alt: "dp4401ex",
            width: 150,
            height: 400
        },
        {
            src: "/images/main_page/slr5500.jpg",
            alt: "slr5500",
            width: 150,
            height: 400
        }
    ];

    return (
        <section className="bg-white/20 py-40">
            <div className="flex flex-col items-center w-full text-center">
                <div className="text-black w-[80%] text-center pb-10">
                    <h4 className="text-lg mb-8 font-bold">
                        چرا از بين دارندگان پروانه تجهيزات راديويى شركت آوا
                        ارتباط سازان را انتخاب كنيم ؟
                    </h4>
                    <p>
                        شما با خريد تجهيزات راديويى اصلى و اورجينال امنيت -
                        آرامش واطمينان خاطر را همراه خود خواهيد داشت . افتخار مى
                        كنيم كه ساليان سال در كنار شماييم.
                    </p>
                </div>
            </div>
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                    backgroundColor: "white",
                    width: "100%"
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(150px, 1fr))",
                        gap: "1rem",
                        justifyItems: "center",
                        width: "100%",
                        maxWidth: "1200px"
                    }}
                >
                    {images.map((image, index) => (
                        <Image
                            key={index}
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            className="transition-transform duration-300 hover:scale-105 h-full w-full"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImageGallery;
