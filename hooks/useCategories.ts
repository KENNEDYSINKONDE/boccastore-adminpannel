import { useEffect, useState } from "react";
import { CategoryService } from "@/services/categoryService";

export const useCategories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchCategories = async () => {
  setLoading(true);
  try {
    const data = await CategoryService.list();

    // Ensure categories is always an array
    setCategories(Array.isArray(data) ? data : data?.data || []);
  } catch {
    setMessage("Failed to fetch categories");
    setCategories([]); // fallback to empty array
  } finally {
    setLoading(false);
  }
};


  const createCategory = async (formData: any) => {
    const response = await CategoryService.create(formData);
    setMessage(response.message || "Category created successfully");
    fetchCategories();
  };

  const updateCategory = async (id: number, formData: any) => {
    const response = await CategoryService.update(id, formData);
    setMessage(response.message || "Category updated successfully");
    fetchCategories();
  };

  const deleteCategory = async (id: number) => {
    const response = await CategoryService.remove(id);
    setMessage(response.message || "Category deleted successfully");
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return { categories, loading, message,createCategory, updateCategory, deleteCategory };
};
