import { useRouter } from "next/navigation";
import { useState } from "react";
import API_URLS from "@/config/api";

export const useLogout = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveToken = (token: string) => {
    localStorage.setItem("auth_token", token);
  };

  const getToken = () => localStorage.getItem("auth_token");

  const removeToken = () => {
    localStorage.removeItem("auth_token");
  };

  const login = async (formData: { phone: string; password: string }) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URLS.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.token) {
        saveToken(result.token);
        router.push("/admin");
      } else {
        setError(result.message || "Login failed");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = getToken();
      if (!token) throw new Error("No token found");

      await fetch(API_URLS.LOGOUT, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      removeToken();
      router.push("/login");
    } catch (err) {
      setError("Failed to logout. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return { login, logout, getToken, error, loading };
};
