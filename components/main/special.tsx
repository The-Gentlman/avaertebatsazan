"use client";

import Link from "next/link";
import { Button, Typography, ConfigProvider, Row, Col } from "antd";

const { Title, Paragraph } = Typography;

export default function FinalCTA() {
    return (
        <ConfigProvider>
            <div
                style={{
                    position: "relative",
                    marginTop: "6rem",
                    overflow: "hidden",
                    minHeight: "60vh",
                    backgroundImage: "url('/images/main_page/test.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    boxShadow: "0 12px 50px rgba(0,0,0,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 50
                }}
            >
                {/* Dark + blur overlay */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "rgba(0, 0, 0, 0.6)",
                        backdropFilter: "blur(4px)",
                        zIndex: 1,
                    }}
                />

                {/* Subtle glowing overlay */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background:
                            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.05), transparent 60%)",
                        zIndex: 1,
                        animation: "glowMove 15s ease-in-out infinite",
                    }}
                />

                {/* Text Content */}
                <Row justify="center" style={{ zIndex: 2, width: "100%", padding: "0 1rem" }}>
                    <Col xs={24} md={20} lg={16} style={{ textAlign: "center" }}>
                        <Title
                            level={1}
                            style={{
                                color: "#fff",
                                fontWeight: 800,
                                fontSize: "2.5rem",
                                marginBottom: "1rem",
                            }}
                        >
                            آماده‌اید قدم بعدی را بردارید؟
                        </Title>
                        <Paragraph
                            style={{
                                color: "#e0e0e0",
                                fontSize: "18px",
                                lineHeight: "1.8",
                                marginBottom: "2.5rem",
                            }}
                        >
                            تیم ما منتظر همکاری با شماست. همین حالا با ما تماس بگیرید و پروژه‌تان را با اطمینان شروع کنید.
                        </Paragraph>
                        <Link href="/contact_us">
                            <Button
                                type="primary"
                                size="large"
                                style={{
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                    padding: "0 2.5rem",
                                    height: "3rem",
                                    borderRadius: "8px",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                تماس با ما
                            </Button>
                        </Link>
                    </Col>
                </Row>

                {/* Keyframe animation */}
                <style jsx>{`
          @keyframes glowMove {
            0% {
              background-position: 0% 0%;
            }
            50% {
              background-position: 100% 100%;
            }
            100% {
              background-position: 0% 0%;
            }
          }
        `}</style>
            </div>
        </ConfigProvider>
    );
}
