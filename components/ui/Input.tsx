import React from "react";
import { InputProps } from "@/types/ui";

const Input = ({
  label,
  name,
  type = "text",
  value,
  placeholder,
  onChange,
  required = false,
}: InputProps)=> {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700 font-medium mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        required={required}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#ff5722]"
      />
    </div>
  );
};
export default Input;
