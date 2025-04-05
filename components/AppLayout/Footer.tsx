"use client";
import { Layout, Row, Col, Typography, Space } from "antd";
import Link from "next/link";
import React from "react";
import {
    FaInstagram,
    FaWhatsapp,
    FaTelegram,
    FaMapMarkerAlt
} from "react-icons/fa";
import Image from "next/image";
const { Footer: AntFooter } = Layout;
const { Title, Text } = Typography;


const licenses = [
    { src: "/images/licenses/license.jpg", alt: "License 1" },
    { src: "/images/licenses/mojavez.png", alt: "License 2" }
];
const contactInfo = {
    email: "https://t.me/ertebatsazan1",
    phone: "02188854402",
    instagram:
        "https://www.instagram.com/avaertebatsazan?igsh=cXRzcGw2ZDJ6NzZr",
    whatsapp: "https://wa.me/09216557616",
    telegram: "https://t.me/avaertebatsazan",
    googleMaps:
        "https://www.google.com/maps/place/AVA+Ertebar+Sazan/@35.7278215,51.3828225,13z/data=!4m6!3m5!1s0x3f8e0115fe4964e3:0xdb33d28a3a0f8480!8m2!3d35.71361!4d51.4046434!16s%2Fg%2F11by_qglqd?entry=ttu&g_ep=EgoyMDI0MTIwOS4wIKXMDSoASAFQAw%3D%3D"
};

const Footer: React.FC = () => {
    return (
        <AntFooter
            style={{
                background: "#7c7c7c",
                color: "#fff",
                padding: "40px 20px",
                paddingBottom: "10px",
                textAlign: "right",
                bottom: "0",
                position: "relative",
                width: "100%",
                zIndex: "1000",
            }}
        >
            <Row
                gutter={[32, 32]}
                justify="space-between"
                className="container mx-auto"
            >
                {/* Logo and Title */}
                <Col xs={24} md={8}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <Link href="/">
                            <Image
                                src="/images/logo/icon.png"
                                alt="logo"
                                width={80}
                                height={50}
                                style={{ cursor: "pointer" }}
                            />
                        </Link>
                        <Image
                            src="/images/logo/logo.png"
                            alt="logo"
                            width={120}
                            height={50}
                            className="mt-2 mr-2"
                        />
                    </div>
                </Col>


            </Row>

            {/* Contact and Social Links */}
            <Row
                gutter={[32, 32]}
                justify="space-between"
                className=" px-24"
                style={{ marginTop: "40px" }}
            >
                <Col xs={24} md={8}>
                    <Title
                        level={4}
                        style={{
                            color: "#fff",
                            marginBottom: "16px",
                            borderBottom: "1px solid #fff",
                            paddingBottom: "8px"
                        }}
                    >
                        شبکه های اجتماعی
                    </Title>
                    <Space size="large" className="px-6">
                        <a
                            href={contactInfo.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-pink-600 transition duration-200 m-2 text-2xl"
                            aria-label="Instagram"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href={contactInfo.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-green-500 transition duration-200 m-2 text-2xl"
                            aria-label="WhatsApp"
                        >
                            <FaWhatsapp />
                        </a>
                        <a
                            href={contactInfo.googleMaps}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-red-500 transition duration-200 m-2 text-2xl"
                            aria-label="Google Maps"
                        >
                            <FaMapMarkerAlt />
                        </a>
                        <a
                            href={contactInfo.telegram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-400 transition duration-200 m-2 text-2xl"
                            aria-label="telegram Maps"
                        >
                            <FaTelegram />
                        </a>
                    </Space>
                </Col>
                {/* Licenses */}
                <Col xs={24} md={8}>
                    <Title
                        level={4}
                        style={{
                            color: "#fff",
                            marginBottom: "16px",
                            borderBottom: "1px solid #fff",
                            paddingBottom: "8px"
                        }}
                    >
                        گواهینامه ها
                    </Title>
                    <Row gutter={[16, 16]} justify="center" className="sm:gap-8 sm:mx-8">
                        {licenses.map((license, index) => (
                            <Col key={index} xs={6} md={6}>
                                <Image
                                    src={license.src}
                                    alt={license.alt}
                                    width={500}
                                    height={500}
                                    className="h-14 max-w-fit rounded-md"
                                />
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>

            {/* Footer Bottom */}
            <Row justify="center" style={{ marginTop: "40px", color: "#fff" }}>
                <Text style={{ color: "#fff" }}>
                    © 2023-{new Date().getFullYear()} تمامی حقوق مادی و معنوی
                    این وبسایت متعلق به شرکت آوا ارتباط سازان می باشد.
                </Text>
            </Row>
            <Row
                justify="center"
                style={{ marginTop: "8px", color: "#000000", opacity: ".1" }}
            >
                <small>Design By Mohammad Ali Foroozani</small>
            </Row>
        </AntFooter>
    );
};

export default Footer;
