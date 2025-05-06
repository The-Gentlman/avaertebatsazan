import "@ant-design/v5-patch-for-react-19";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/AppLayout/Navbar";
import metaConfig from "@/config/meta";
import { getUrl } from "@/lib/utils";
import Footer from "@/components/AppLayout/Footer";
import AnimatedBackground from "@/components/AppLayout/AnimatedBackground";
import ContactButton from "@/components/AppLayout/Contact";

export const metadata: Metadata = {
    title: {
        default: metaConfig.title,
        template: "%s | AVA ERTEBAT SAZAN",
    },
    generator: metaConfig.author.name,
    applicationName: metaConfig.title,
    description: metaConfig.description,
    referrer: "origin-when-cross-origin",
    keywords: [
        "آوا ارتباط سازان",
        "اوا ارتباط سازان",
        "بیسیم موتورولا",
        "تعمیرات بیسیم موتورولا",
        "بیسیم دیجیتال",
        "بیسیم ضد انفجار",
        "بیسیم DP1400",
        "بیسیم DP4801E",
        "بیسیم DP4801EX",
        "بیسیم DP4401EX",
        "باطری بیسیم موتورولا",
        "باطری NNTN8359C",
        "تکرار کننده موتورولا",
        "ریپیتر SLR5500",
        "لوازم جانبی بیسیم موتورولا",
        "تعمیرات بیسیم آوا ارتباط سازان",
        "تعمیرات بیسیم و تجهیزات موتورولا",
        "تعمیرات بیسیم ضد انفجار",
        "شبکه بیسیم",
        "رادیو موتورولا",
        "گزارش سلامت اینترنت",
        "پشتیبانی بیسیم موتورولا",
        "نصب بیسیم",
        "نصب شبکه وای فای",
        "طراحی شبکه",
        "سرویس‌دهی تجهیزات بیسیم",
        "نصب و راه‌اندازی تجهیزات بیسیم",
        "پشتیبانی و تعمیرات شبکه",
        "تعمیرات تجهیزات ارتباطی",
        "تعمیرات NTD و Fobot",
        "نصب PABX",
        "تعمیرات VoIP",
        "نصب WiFi access point",
        "نصب شبکه NBN",
        "نصب سیستم دوربین مداربسته CCTV",
        "پشتیبانی از مشتریان بیسیم موتورولا",
        "مهندسی ارتباطات",
        "تعمیرات فایبر نوری",
        "خرید بیسیم موتورولا",
        "خرید بیسیم",
        "بیسیم",
        "خرید بیسیم موتورولا",
        "واکی تاکی",
        "تعمیرات شبکه",
        "avasertebat",
        "avaertebatsazan",
        "ava ertebat sazan",
        "ava ertebatsazan",
    ],
    authors: [
        {
            name: metaConfig.author.name,
        },
    ],
    creator: metaConfig.author.name,
    publisher: metaConfig.author.name,
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL(getUrl()),
    alternates: {
        canonical: "/",
        languages: {
            "en-US": "/en-US",
            "de-DE": "/de-DE",
        },
    },
    robots: {
        index: false,
        follow: true,
        nocache: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    icons: {
        icon: [
            {
                url: "/favicons/favicon-16x16.png",
                sizes: "16x16",
                type: "image/png",
            },
            {
                url: "/favicons/favicon-32x32.png",
                sizes: "32x32",
                type: "image/png",
            },
            {
                url: "/favicons/android-icon-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
        ],
        shortcut: ["/favicons/favicon-32x32.png"],
        apple: [
            { url: "/favicons/apple-icon.png" },
            {
                url: "/apple-icon-180x180.png",
                sizes: "180x180",
                type: "image/png",
            },
        ],
        other: [
            {
                rel: "apple-touch-icon-precomposed",
                url: "/favicons/apple-touch-icon.png",
            },
        ],
    },

    manifest: `/favicons/manifest.json`,
    appleWebApp: {
        capable: true,
        title: metaConfig.title,
        statusBarStyle: "black-translucent",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa">
            <body>
                <Navbar />
                <section>
                    <AnimatedBackground />
                    {children}
                </section>
                <ContactButton />
                <Footer />
            </body>
        </html>
    );
}
