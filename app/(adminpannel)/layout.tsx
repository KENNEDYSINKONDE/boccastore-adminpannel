import React from 'react';
import Link from "next/link";
import Image from "next/image";
import Menu from "@/components/Menu";
import Navbar from '@/components/Navbar';

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex">
            {/* LEFT SIDE - Fixed Sidebar */}
            <div className="fixed left-0 top-0 h-screen bg-gray-900 text-white 
                            flex flex-col items-center lg:items-stretch
                            w-[60px] sm:w-[70px] md:w-[80px] lg:w-[16%] xl:w-[14%] p-4 ">
                <Link
                    href="/"
                    className="flex items-center justify-center lg:justify-start gap-2 mb-6"
                >
                    <Image src="/logo/images/logo1.png" alt="logo" width={32} height={32} />
                    <span className="hidden lg:block text-gray-400 font-bold tracking-tight">
                        Admin Panel
                    </span>
                </Link>
                <Menu />
            </div>

            {/* RIGHT SIDE */}
            <div className="ml-[60px] sm:ml-[70px] md:ml-[80px] lg:ml-[16%] xl:ml-[14%] w-full ">
                {/* Fixed Navbar */}
                <div className="sticky top-0 z-50 bg-white shadow">
                    <Navbar />
                </div>

                {/* Scrollable Content */}
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
}
