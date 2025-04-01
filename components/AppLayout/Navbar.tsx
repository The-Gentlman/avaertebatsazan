"use client";

import React, { useState } from "react";
import NavbarData from "../../models/Navbar";
import Image from "next/image";
import Link from "next/link";
const { links } = NavbarData;
// const { logo, links, action } = NavbarData;

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const NavModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    interface LinkProps {
        parent: string;
        link?: string;
        children:
        | {
            name: string;
            desc: string;
            link: string;
        }[]
        | null;
    }

    const [parent, setParent] = useState<LinkProps | null>(null);
    const handleClick = (link: LinkProps) => {
        if (link.link != null) {
            window.location.href = link.link;
        } else {
            setParent(link);
        }
    };

    if (!isOpen) return null;
    return (
        <div className="block lg:hidden absolute top-0 w-screen z-50 h-screen">
            <div className="bg-white text-slate-600  w-full min-h-[600px] h-auto p-3 flex flex-col justify-between">
                <div className="relative ">
                    <div className="flex items-center justify-between pb-5">
                        <Link href="/">
                            <Image
                                src="/images/logo/logo.png"
                                alt="logo"
                                width={120}
                                height={50}
                                className="mt-2 mr-2"
                            />
                        </Link>
                        <button
                            onClick={() => {
                                setParent(null);
                                onClose();
                            }}
                        >
                            <svg width="40" height="40" viewBox="0 0 40 40" >
                                <path
                                    d="M25.6 14.3a1 1 0 0 1 0 1.4l-4.24 4.25 4.25 4.24a1 1 0 1 1-1.42 1.42l-4.24-4.25-4.24 4.25a1 1 0 0 1-1.42-1.42l4.25-4.24-4.25-4.24a1 1 0 0 1 1.42-1.42l4.24 4.25 4.24-4.25a1 1 0 0 1 1.42 0z"
                                    fill="#4F5B76"
                                ></path>
                            </svg>
                        </button>
                    </div>
                    <div className={`${parent === null ? "" : "hidden"}`}>
                        {links.map((link, index) => (
                            <button
                                key={link.parent}
                                className="flex flex-col w-full"
                                onClick={() => handleClick(link)}
                            >
                                <div className="w-full">
                                    <div className="py-3 px-2 flex justify-between items-center my-2">
                                        <h1 className="font-normal">{link.parent}</h1>
                                        {link.link ? null : (
                                            <svg
                                                fill="none"
                                                viewBox="0 0 16 16"
                                                width="16"
                                                height="16"
                                            >
                                                <path
                                                    className="fill-slate-600"
                                                    d="M5.29316 2.9087c-.39088-.39089-.39088-1.02464 0-1.41552.39089-.39089 1.02464-.39089 1.41553 0l6.29971 6.29973c.3905.39052.3905 1.02368 0 1.41421L6.70869 15.5068c-.39089.3909-1.02464.3909-1.41553 0-.39088-.3908-.39088-1.0246 0-1.4155l5.59134-5.59129L5.29316 2.9087Z"
                                                ></path>
                                            </svg>
                                        )}
                                    </div>
                                    {index !== links.length - 1 && (
                                        <hr className="border-dashed" />
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                    <div className="py-3 px-2" id="sub-items">
                        <button
                            className={`flex justify-center items-center gap-2 mb-10 ${parent === null ? "hidden" : ""
                                }`}
                            onClick={() => setParent(null)}
                        >
                            <svg
                                width="7"
                                height="10"
                                viewBox="0 0 7 10"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    className="fill-transparent"
                                    d="M5.5 9L1.5 5L5.5 1"
                                    stroke="black"
                                ></path>
                            </svg>
                            <p className="text-indigo-500 font-normal">بازگشت</p>
                        </button>
                        <h1 className="text-md font-normal mb-3 text-slate-500 uppercase">
                            {parent?.parent}
                        </h1>
                        <hr />
                        {parent?.children?.map((child) => (
                            <a key={child.name} href={child.link} className="group">
                                <div className="py-2 rounded-lg w-full">
                                    <p className="font-normal text-slate-800">{child.name}</p>
                                    <p className="text-slate-500 group-hover:text-slate-800 animate-short">
                                        {child.desc}
                                    </p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Navbar = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };
    return (
        <nav className="fixed bg-gray-200/85 z-[1000] backdrop-blur-md drop-shadow-md">
            {/* Desktop */}
            <div className="hidden lg:block">
                <div className="w-screen justify-between items-center flex p-5 text-gray-900 py-3">
                    <div>
                        <ul className="flex items-center justify-center gap-10">
                            {links.map((link) => (
                                <li className="relative group" key={link.parent}>
                                    {link.link ? (
                                        <a
                                            href={link.link}
                                            className="font-normal cursor-pointer hover:opacity-50"
                                        >
                                            {link.parent}
                                        </a>
                                    ) : (
                                        <button className="font-normal cursor-default hover:opacity-50">
                                            {link.parent}
                                        </button>
                                    )}
                                    {link.children && (
                                        <div className="absolute top-0 -left-[12rem] transition translate-y-4 invisible opacity-0 group-hover:opacity-100 group-hover:visible animate-short group-hover:transform z-50 min-w-[250px] transform">
                                            <div className="relative top-6 p-2 bg-white rounded-xl shadow-xl w-full flex flex-col z-50">
                                                <div className="w-10 h-10 bg-white transform rotate-45 absolute top-0 z-0 translate-x-0 rounded-sm"></div>
                                                {link.children && (
                                                    <div
                                                        className={`grid ${link.children.length > 4
                                                            ? "grid-cols-2 min-w-[500px]"
                                                            : "grid-cols-1"
                                                            }`}
                                                    >
                                                        {link.children.map((child) => (
                                                            <a
                                                                key={child.name}
                                                                href={child.link}
                                                                className="z-50"
                                                            >
                                                                <div className="py-2 px-4 hover:bg-slate-100 rounded-lg w-full">
                                                                    <p className="font-normal text-slate-800">
                                                                        {child.name}
                                                                    </p>
                                                                    <p className="text-sm text-slate-500">
                                                                        {child.desc}
                                                                    </p>
                                                                </div>
                                                            </a>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <Link href="/">
                            <Image
                                src="/images/logo/logo.png"
                                alt="logo"
                                width={120}
                                height={50}
                                className="mt-2 mr-2"
                            />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile */}
            <div className="lg:hidden text-gray-950 w-[100vw]">
                <div className="p-7">
                    <div className="flex justify-between items-center">
                        <Link href="/">
                            <Image
                                src="/images/logo/logo.png"
                                alt="logo"
                                width={120}
                                height={50}
                                className="mt-2 mr-2"
                            />
                        </Link>
                        <button
                            onClick={openModal}
                            className="bg-black bg-opacity-5 py-3 px-4 rounded-full cursor-pointer"
                        >
                            <svg width="16" height="10" viewBox="0 0 16 10">
                                <title>Open mobile navigation</title>
                                <g fill="black">
                                    <rect y="8" width="16" height="2" rx="1"></rect>
                                    <rect y="4" width="16" height="2" rx="1"></rect>
                                    <rect width="16" height="2" rx="1"></rect>
                                </g>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <NavModal isOpen={isModalOpen} onClose={closeModal} />
        </nav>
    );
};

export default Navbar;