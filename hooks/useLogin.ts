import { useState } from "react";
import { useRouter } from "next/navigation"; // for client-side navigation
import { LoginFormData } from "@/types/auth";
import API_URLS from "@/config/api";

export const useLogin = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({ phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); // clear previous error
    setLoading(true);

    try {
      const response = await fetch(API_URLS.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        // Successful login → redirect
        router.push("/admin");
      } else {
        // Failed login → show backend error
        setError(result.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return { formData, loading, error, handleChange, handleSubmit };
};
