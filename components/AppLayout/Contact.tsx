"use client";

import React, { useState, useEffect } from "react";
import { Divider, Tabs, Modal } from "antd";
import {
    FaInstagram,
    FaWhatsapp,
    FaTelegram,
    FaMapMarkerAlt,
    FaPhone,
    FaTimes,
    FaComments,
    FaExternalLinkAlt,
    FaEnvelope,
} from "react-icons/fa";
import INFO from "@/models/Information";

const ContactButton = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("1");

    // Close modal with escape key
    useEffect(() => {
        const handleEscapeKey = (e: any) => {
            if (e.key === "Escape" && isModalOpen) {
                setIsModalOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscapeKey);
        return () => window.removeEventListener("keydown", handleEscapeKey);
    }, [isModalOpen]);

    // Prevent scroll when modal is open
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isModalOpen]);

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);
    const handleTabChange = (key: any) => setActiveTab(key);

    const contactInfo = {
        telegram: INFO.telegram,
        phone: INFO.phone,
        instagram: INFO.instagram,
        whatsapp: INFO.whatsapp,
        location: {
            address: INFO.address,
            mapUrl: "https://www.google.com/maps/place/AVA+Ertebar+Sazan/@35.7278215,51.3828225,13z/data=!4m6!3m5!1s0x3f8e0115fe4964e3:0xdb33d28a3a0f8480!8m2!3d35.71361!4d51.4046434!16s%2Fg%2F11by_qglqd?entry=ttu",
        },
    };

    const ContactItem = ({
        icon,
        title = String,
        value = null,
        link = String,
        isExternal = false,
    }) => (
        <div className="flex items-start py-3">
            <div className="bg-blue-50 p-3 rounded-full">{icon}</div>
            <div className="ms-4 flex-1">
                <h3 className="text-md font-medium text-gray-800  font-samim">
                    {title}
                </h3>
                <a
                    href={link}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="text-blue-600 hover:text-blue-800 flex items-center transition font-samim"
                >
                    {value}
                    {isExternal && (
                        <FaExternalLinkAlt size={12} className="ms-2" />
                    )}
                </a>
            </div>
        </div>
    );

    const SocialButton = ({ href, icon, color, hoverColor, label }) => (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${color} hover:${hoverColor} text-white p-3 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-110 inline-flex items-center justify-center mx-2  font-samim`}
            style={{ width: "40px", height: "40px" }}
            aria-label={label}
        >
            {icon}
        </a>
    );

    const tabItems = [
        {
            key: "1",
            label: `ارتباط با ما`,
            children: (
                <div className="space-y-2 py-4">
                    <ContactItem
                        icon={<FaPhone size={20} className="text-green-500" />}
                        title="تلفن"
                        value={contactInfo.phone}
                        link={`tel:${contactInfo.phone}`}
                    />

                    <ContactItem
                        icon={<FaEnvelope size={20} className="text-red-500" />}
                        title="ایمیل"
                        value="info@avaertebatsazan.com"
                        link="mailto:info@avaertebatsazan.com"
                    />

                    <Divider className="my-6 font-samim">
                        شبکه‌های اجتماعی
                    </Divider>

                    <div className="flex justify-center">
                        <SocialButton
                            href={contactInfo.instagram}
                            icon={<FaInstagram size={16} />}
                            color="bg-gradient-to-r from-purple-500 to-pink-500"
                            hoverColor="bg-gradient-to-r from-purple-600 to-pink-600"
                            label="Instagram"
                        />
                        <SocialButton
                            href={contactInfo.whatsapp}
                            icon={<FaWhatsapp size={16} />}
                            color="bg-green-500"
                            hoverColor="bg-green-200"
                            label="WhatsApp"
                        />

                        <SocialButton
                            href={contactInfo.location.mapUrl}
                            icon={<FaMapMarkerAlt size={16} />}
                            color="bg-red-500"
                            hoverColor="bg-red-600"
                            label="Location"
                        />
                        <SocialButton
                            href={contactInfo.telegram}
                            icon={<FaTelegram size={16} />}
                            color="bg-blue-500"
                            hoverColor="bg-blue-600"
                            label="Telegram"
                        />
                    </div>
                </div>
            ),
        },
        {
            key: "2",
            label: `موقعیت ما`,
            children: (
                <div className="py-4">
                    <div className="rounded-lg overflow-hidden shadow-md mb-6 bg-gray-100">
                        <iframe
                            title="Company Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.9776893797874!2d51.40245511526648!3d35.71360988018494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e0115fe4964e3%3A0xdb33d28a3a0f8480!2sAVA%20Ertebar%20Sazan!5e0!3m2!1sen!2suk!4v1602764946563!5m2!1sen!2suk"
                            width="100%"
                            height="250"
                            style={{ border: 0 }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                    <div className="text-center">
                        <h3 className="font-bold text-lg text-gray-800 font-samim">
                            آدرس ما
                        </h3>
                        <p className="text-gray-600 mt-2 font-samim">
                            {contactInfo.location.address}
                        </p>
                        <a
                            href={contactInfo.location.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-blue-600 hover:text-blue-800 mt-4 transition"
                        >
                            <span className=" font-samim">
                                نمایش در گوگل مپ
                            </span>
                            <FaExternalLinkAlt size={12} className="ms-2" />
                        </a>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <>
            <button
                onClick={handleOpenModal}
                className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-full px-5 py-3 text-white shadow-lg z-40 flex items-center transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
                <FaComments size={18} className="ml-2" />
                <span className="font-medium font-samim">ارتباط با ما</span>
            </button>

            <Modal
                open={isModalOpen}
                onCancel={handleCloseModal}
                footer={null}
                centered
                closeIcon={<FaTimes size={20} />}
                width={480}
                className="rtl-modal"
                styles={{
                    header: {
                        borderBottom: "1px solid #f0f0f0",
                        padding: "16px 24px",
                    },
                    body: {
                        padding: "0",
                    },
                    mask: {
                        backdropFilter: "blur(4px)",
                    },
                }}
                title={
                    <div className="flex items-center">
                        <span className="text-xl font-bold font-samim">
                            آوا ارتباط سازان
                        </span>
                    </div>
                }
            >
                <Tabs
                    activeKey={activeTab}
                    onChange={handleTabChange}
                    items={tabItems}
                    centered
                    className="contact-tabs"
                />
            </Modal>

            <style jsx global>{`
                .rtl-modal .ant-modal-content {
                    direction: rtl;
                }

                .contact-tabs .ant-tabs-nav::before {
                    border-bottom: none;
                }

                .contact-tabs .ant-tabs-tab {
                    font-size: 16px;
                    padding: 12px 16px;
                }

                .contact-tabs .ant-tabs-tab + .ant-tabs-tab {
                    margin: 0;
                }

                .contact-tabs .ant-tabs-content-holder {
                    padding: 0 24px;
                }
            `}</style>
        </>
    );
};

export default ContactButton;
