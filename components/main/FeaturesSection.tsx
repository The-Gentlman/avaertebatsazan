"use client";
import React from "react";
import {
    UserOutlined,
    ToolOutlined,
    ShopOutlined,
    SafetyOutlined
} from "@ant-design/icons";
import { Typography } from "antd";

const { Title, Text } = Typography;

const FeaturesSection = () => {
    const features = [
        {
            icon: (
                <UserOutlined
                    style={{ fontSize: "2.5rem", color: "#1890ff" }}
                />
            ),
            title: "خدمات مشتریان",
            description:
                "تیم پشتیبانی آوا ارتباط سازان همواره آماده ارائه راهنمایی و پاسخ به سوالات شما در زمینه استفاده و نگهداری از بی‌سیم‌ها است."
        },
        {
            icon: (
                <ToolOutlined
                    style={{ fontSize: "2.5rem", color: "#1890ff" }}
                />
            ),
            title: "تعمیرات تخصصی",
            description:
                "با بهره‌گیری از تجهیزات پیشرفته و تیم فنی مجرب، تمامی خدمات تعمیر بی‌سیم‌ها به صورت تضمینی ارائه می‌شود."
        },
        {
            icon: (
                <ShopOutlined
                    style={{ fontSize: "2.5rem", color: "#1890ff" }}
                />
            ),
            title: "فروش بی‌سیم",
            description:
                "انواع بی‌سیم‌های با کیفیت بالا و مناسب برای تمامی کاربردها را از آوا ارتباط سازان خریداری کنید."
        },
        {
            icon: (
                <SafetyOutlined
                    style={{ fontSize: "2.5rem", color: "#1890ff" }}
                />
            ),
            title: "گارانتی معتبر",
            description:
                "تمامی محصولات ارائه شده دارای گارانتی رسمی آوا ارتباط سازان هستند تا خیال شما از بابت کیفیت راحت باشد."
        }
    ];

    return (
        <section
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "justify",
                backgroundColor: "#f9f9f9"
            }}
            className="py-40 pb-32"
        >
            <Title
                level={3}
                style={{ marginBottom: "8px" }}
                className="pb-4 text-center font-samimFd"
            >
                آوا ارتباط سازان همراه شما
            </Title>
            <Text
                style={{
                    marginBottom: "24px"
                }}
                className="w-full text-center"
            >
                آوا ارتباط سازان ارائه‌دهنده بهترین خدمات فروش، تعمیر و گارانتی
                بی‌سیم در ایران.
            </Text>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "20px",
                    width: "100%"
                }}
            >
                {features.map((feature, index) => (
                    <div
                        key={index}
                        style={{
                            textAlign: "center",
                            backgroundColor: "#ffffff",
                            padding: "40px 20px",
                            borderRadius: "10px",
                            margin: "20px 20px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            minHeight: "250px",
                            fontFamily: "samim"
                        }}
                    >
                        {feature.icon}
                        <Title level={4} style={{ marginTop: "10px" }}>
                            {feature.title}
                        </Title>
                        <Text style={{ color: "#555", }}>
                            {feature.description}
                        </Text>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
