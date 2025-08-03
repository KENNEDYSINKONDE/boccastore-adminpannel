"use client";

import React from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { LoginFormProps } from "@/types/auth";

interface ExtendedLoginFormProps extends LoginFormProps {
  error?: string | null;
}

export default function LoginForm({
  formData,
  loading,
  handleChange,
  handleSubmit,
  error,
}: ExtendedLoginFormProps) {
  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-gray-50 p-8 rounded-xl shadow-lg"
    >
      <h2 className="text-3xl font-semibold text-center mb-6 text-[#ff5722]">
        Login
      </h2>

      {/* Error message */}
      {error && (
        <p className="mb-4 text-red-500 text-center font-medium">{error}</p>
      )}

      <Input
        label="Phone Number"
        name="phone"
        value={formData.phone}
        placeholder="+255xxxxxxxxx"
        onChange={handleChange}
        required
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        placeholder="••••••••"
        onChange={handleChange}
        required
      />

      <Button label="Login" loading={loading} />
    </form>
  );
}
