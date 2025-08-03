"use client";

import React, { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "@/components/auth/Loader";
import LoginForm from "@/components/auth/LoginForm";
import {useLogin}  from "@/hooks/useLogin";

const LoginPage = () => {
  const [initialLoading, setInitialLoading] = useState(true);
  const { formData, loading,error, handleChange, handleSubmit } = useLogin();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    const timer = setTimeout(() => setInitialLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (initialLoading) return <Loader />;

  return (
    <Suspense fallback={<div className="text-center">Loading...</div>}>
      <div className="flex flex-col lg:flex-row h-screen">
        {/* LEFT SIDE */}
        <div
          className="flex-1 bg-gray-100 flex flex-col justify-center items-start p-10"
          data-aos="fade-right"
        >
          <h1 className="text-4xl font-bold text-[#ff5722] mb-4">
            Bocca Online Store
          </h1>
          <p className="text-gray-700 mb-6">
            Shop smarter with Bocca Online Store. Seamless experience, secure
            checkout, and amazing deals all in one place.
          </p>
          <Image
            src="/logo/images/logo1.png"
            alt="Bocca Online Store"
            width={400}
            height={300}
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* RIGHT SIDE */}
        <div
          className="flex-1 flex justify-center items-center bg-white p-10"
          data-aos="fade-left"
        >
          <LoginForm
            formData={formData}
            loading={loading}
            error={error} 
            handleChange={handleChange}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
    </Suspense>
  );
}
export default LoginPage;
