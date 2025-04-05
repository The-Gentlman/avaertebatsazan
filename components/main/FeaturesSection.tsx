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
            icon: <UserOutlined style={{ fontSize: "2.5rem", color: "#1890ff" }} />,
            title: "خدمات مشتریان",
            description:
                "تیم پشتیبانی آوا ارتباط سازان همواره آماده ارائه راهنمایی و پاسخ به سوالات شما در زمینه استفاده و نگهداری از بی‌سیم‌ها است."
        },
        {
            icon: <ToolOutlined style={{ fontSize: "2.5rem", color: "#1890ff" }} />,
            title: "تعمیرات تخصصی",
            description:
                "با بهره‌گیری از تجهیزات پیشرفته و تیم فنی مجرب، تمامی خدمات تعمیر بی‌سیم‌ها به صورت تضمینی ارائه می‌شود."
        },
        {
            icon: <ShopOutlined style={{ fontSize: "2.5rem", color: "#1890ff" }} />,
            title: "فروش بی‌سیم",
            description:
                "انواع بی‌سیم‌های با کیفیت بالا و مناسب برای تمامی کاربردها را از آوا ارتباط سازان خریداری کنید."
        },
        {
            icon: <SafetyOutlined style={{ fontSize: "2.5rem", color: "#1890ff" }} />,
            title: "گارانتی معتبر",
            description:
                "تمامی محصولات ارائه شده دارای گارانتی رسمی آوا ارتباط سازان هستند تا خیال شما از بابت کیفیت راحت باشد."
        }
    ];

    return (
        <section className="bg-white/50 py-20 px-4 sm:px-6 lg:px-12 text-center">
            <Title
                level={3}
                className="font-bold font-samimFd text-xl sm:text-2xl md:text-3xl pb-4"
            >
                آوا ارتباط سازان همراه شما
            </Title>
            <Text className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto pb-10 block">
                آوا ارتباط سازان ارائه‌دهنده بهترین خدمات فروش، تعمیر و گارانتی بی‌سیم در ایران.
            </Text>

            {/* Grid layout, but 1 item per row on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center space-y-4 min-h-[240px]"
                    >
                        <div className="text-blue-500 text-4xl">{feature.icon}</div>
                        <Title level={4} className="!text-lg font-semibold">
                            {feature.title}
                        </Title>
                        <Text className="text-gray-600 text-sm leading-relaxed">
                            {feature.description}
                        </Text>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
