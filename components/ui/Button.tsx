import React from "react";
import { ButtonProps } from "@/types/ui";

const Button = ({
  label,
  type = "submit",
  loading = false,
  onClick,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`w-full bg-[#ff5722] cursor-pointer justify-center py-2 px-4 text-white rounded-lg transition-all duration-300 ${
        loading ? "opacity-70 cursor-not-allowed" : "hover:bg-orange-600"
      }`}
    >
      {loading ? "Processing..." : label}
    </button>
  );
};

export default Button;

