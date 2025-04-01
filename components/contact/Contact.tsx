"use client";

import React, { useState } from "react";
import {
    FaWhatsapp,
    FaTelegramPlane,
    FaInstagram,
    FaPhoneAlt,
    FaMapMarkerAlt
} from "react-icons/fa";

const ContactComponent = () => {
    const [loading, setLoading] = useState(true);
    const handleMapLoad = () => {
        setLoading(false);
    };

    return (
        <section className="pt-32 px-4 sm:px-6 lg:px-8 rtl">
            <div className="max-w-7xl mx-auto ">
                <h2 className="text-4xl font-extrabold text-black text-center mb-8">
                    تماس با ما
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <div className="p-6 bg-gray-50 rounded-2xl shadow-xl flex flex-col justify-between">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            اطلاعات تماس
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-center text-lg hover:scale-105 transition-transform duration-300">
                                <FaPhoneAlt className="text-xl text-blue-600 mr-3" />
                                <span className="mx-2 text-gray-800">
                                    تلفن:
                                </span>
                                <div className="flex flex-col space-y-1">
                                    <a
                                        href="tel:+2188854402"
                                        className="text-black hover:text-blue-400"
                                    >
                                        ۰۲۱-۸۸۸۵۴۴۰۲
                                    </a>
                                    <a
                                        href="tel:+2188854405"
                                        className="text-black hover:text-blue-400"
                                    >
                                        ۰۲۱-۸۸۸۵۴۴۰۵
                                    </a>
                                    <a
                                        href="tel:+2188854407"
                                        className="text-black hover:text-blue-400"
                                    >
                                        ۰۲۱-۸۸۸۵۴۴۰۷
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center text-lg hover:scale-105 transition-transform duration-300">
                                <FaTelegramPlane className="text-xl text-blue-500 mr-3" />
                                <span className="mx-2 text-gray-800">
                                    تلگرام:
                                </span>
                                <a
                                    href="https://t.me/ertebatsazan1"
                                    className="text-black ltr hover:text-blue-400"
                                >
                                    @ErtebatSazan
                                </a>
                            </li>
                            <li className="flex items-center text-lg hover:scale-105 transition-transform duration-300">
                                <FaWhatsapp className="text-xl text-green-600 mr-3" />
                                <span className="mx-2 text-gray-800">
                                    واستاپ:
                                </span>
                                <a
                                    href="https://wa.me/09216557616"
                                    className="text-black ltr hover:text-blue-400"
                                >
                                    ۰۹۲۱۶۵۵۷۶۱۶
                                </a>
                            </li>
                            <li className="flex items-center text-lg hover:scale-105 transition-transform duration-300">
                                <FaInstagram className="text-xl text-pink-600 mr-3" />
                                <span className="mx-2 text-gray-800">
                                    اینستاگرام:
                                </span>
                                <a
                                    href="https://www.instagram.com/avaertebatsazan?igsh=cXRzcGw2ZDJ6NzZr"
                                    className="text-black ltr hover:text-blue-400"
                                >
                                    AvaErtebatSazan
                                </a>
                            </li>
                            <li className="flex items-center text-lg hover:scale-105 transition-transform duration-300">
                                <FaMapMarkerAlt className="text-xl text-gray-600 mr-3" />
                                <span className="mx-2 text-gray-800">
                                    ادرس:
                                </span>
                                <span className="text-sm text-black">
                                    تهران – میدان فاطمی – خیابان فلسطین شمالی –
                                    پلاک ۴۷۵ – واحد ۵۰
                                </span>
                            </li>
                            <li className="flex items-center text-lg hover:scale-105 transition-transform duration-300">
                                <FaMapMarkerAlt className="text-xl text-gray-600 mr-3" />
                                <span className="mx-2 text-gray-800">
                                    فاکس:
                                </span>
                                <a
                                    href="tel:+989123456789"
                                    className="text-black ltr hover:text-blue-400"
                                >
                                    ۹۸۲۱-۸۸۹۱۷۹۸۴
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Map */}
                    <div className="bg-white rounded-2xl shadow-xl relative flex items-center justify-center">
                        {loading && (
                            <div className="absolute inset-0 flex justify-center items-center bg-white bg-opacity-75">
                                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            </div>
                        )}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12958.378008671365!2d51.4012313!3d35.711595!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e0115fe4964e3%3A0xdb33d28a3a0f8480!2sAVA%20Ertebar%20Sazan!5e0!3m2!1sen!2sde!4v1733932996902!5m2!1sen!2sde"
                            width="100%"
                            height="100%"
                            style={{ border: "0" }}
                            allowFullScreen
                            loading="lazy"
                            onLoad={handleMapLoad}
                            className="rounded-2xl"
                        />
                    </div>
                </div>
                <div className="my-12 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        چرا ما را انتخاب کنید؟
                    </h3>
                    <p className="text-gray-600">
                        ما بهترین خدمات را با کیفیت عالی ارائه می‌دهیم. تماس
                        بگیرید و از خدمات ما بهره‌مند شوید.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ContactComponent;
