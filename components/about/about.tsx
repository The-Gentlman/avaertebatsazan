"use client";
import React from "react";
import Image from "next/image";
import { Card, Typography, Row, Col, Space } from "antd";

const { Title, Paragraph } = Typography;

const AboutLanding = () => {
    return (
        <section className="py-12 flex justify-center border-none shadow-none mb-24">
            <div className="max-w-7xl w-fulls sm:px-6 lg:px-8 rounded-2xl shadow-lg mt-24 bg-gradient-to-b from-blue-50 to-gray-100">
                <Card className="p-8 border-0 bg-transparent">
                    <Row gutter={[16, 16]} justify="center" align="middle">
                        {/* Text Section */}
                        <Col xs={24} sm={24} md={12} lg={12} xl={12}>
                            <div className="text-right mb-8 lg:mb-0">
                                <Title
                                    level={3}
                                    className="text-gray-800 mb-6 text-justify"
                                >
                                    شرکت آوا ارتباط سازان (آوا ارتباط سازان
                                    منطقه آزاد انزلی)
                                </Title>
                                <Paragraph className="text-lg text-gray-700 mb-6 text-justify">
                                    شرکت آوا ارتباط سازان با بهره گیری از
                                    مهندسین و متخصصان توانمند در زمینه مخابرات و
                                    الکترونیک تاسیس گردیده و دارای پروانه واردات
                                    و فروش سیستم های رادیویی به کشور از سازمان
                                    تنظیم مقررات و ارتباطات رادیویی است. و محور
                                    فعالیتهای این شرکت بدین شرح است:
                                </Paragraph>
                                <Space
                                    direction="vertical"
                                    size="middle"
                                    className="text-gray-700 mb-8 text-justify"
                                >
                                    <Paragraph>
                                        • مشاوره و طراحی شبکه های رادیویی
                                        اختصاصی (ترانک ، ديجيتال ، رادیو تلفنی
                                        وعادی ، خاص مناطق ویژه پالایشگاهی و...)
                                    </Paragraph>
                                    <Paragraph>
                                        • نظارت و اجرای طرحهای شبکه رادیویی ،
                                        کنترل و دیسپاچینگ وشبکه های DMR وIP Base
                                        و تبدیل شبکه رادیویی آنالوگ به قابلیتهای
                                        سیستم های IP Base
                                    </Paragraph>
                                    <Paragraph>
                                        • مشاوره و ارائه راه حل های جامع رادیویی
                                        در شبکه های ارتباطی و بررسی رفع ایرادات
                                        واشکالات شبکه های رادیویی
                                    </Paragraph>
                                    <Paragraph>
                                        • مشاوره ونظارت در زمینه خرید و واردات
                                        سیستمهای رادیویی
                                    </Paragraph>
                                    <Paragraph>
                                        • تهیه و ارائه سیستمهای رادیویی و تامین
                                        قطعات ولوازم یدکی از مارکهای معتبر و با
                                        در نظر داشتن مرغوبیت
                                    </Paragraph>
                                </Space>
                                <Title
                                    level={5}
                                    className="text-gray-800 mb-6 text-justify"
                                >
                                    این شرکت علاوه بر واردات و فروش بی سیم و
                                    کلیه لوازم جانبی آن توانسته است در زمینه
                                    تعمیرات و خدمات پس از فروش نیز سرویس قابل
                                    قبولی به مشتریان خود ارائه نماید و در سالهای
                                    اخیر نسبت به طراحی شبکه های مختلف جهت دریافت
                                    اخذ مجوز بی سیم برای مراکز و پالایشگاه های
                                    مختلف اقدام نموده است.
                                </Title>
                            </div>
                        </Col>

                        {/* Image Section */}
                        <Col
                            xs={24}
                            sm={24}
                            md={12}
                            lg={12}
                            xl={12}
                            className="flex justify-center"
                        >
                            <div
                                className="relative w-full m-5"
                                style={{
                                    height: 0,
                                    paddingBottom: "100%",
                                    backgroundColor: "#fff",
                                }}
                            >
                                <Image
                                    src={"/images/logos.png"}
                                    alt="Company Logo"
                                    layout="fill"
                                    objectFit="contain"
                                    className="rounded-lg shadow-lg"
                                />
                            </div>
                        </Col>
                    </Row>
                </Card>
            </div>
        </section>
    );
};

export default AboutLanding;
