"use client"
import { useState, useEffect } from "react";
import { useCategories } from "@/hooks/useCategories";
import { CategoryForm } from "@/components/categories/CategoryForm";
import { CategoryList } from "@/components/categories/CategoryList";
import { FiPlus } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "@/components/ui/Loader";
import { FiX } from "react-icons/fi"; // Close icon

export default function CategoryPage() {
  const {
    categories,
    loading,
    message,
    currentPage,
    lastPage,
    setCurrentPage,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();

  const emptyCategory = { name: "", slug: "", description: "" };
  const [editingCategory, setEditingCategory] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-6 relative">
      {/* Success/Error Messages */}
      {message && (
        <div 
        data-aos="flip-left"
        data-aos-delay="300"
        className="absolute top-2 right-2 bg-green-500 text-white px-4 py-2 rounded shadow-md">
          {message}
        </div>
      )}

      {/* Desktop Form */}
      <div
        data-aos="flip-up"
        className="hidden lg:block lg:w-1/3"
      >
        <CategoryForm
          key={editingCategory?.id || "new"}
          initialData={editingCategory || emptyCategory}
          onSubmit={(data) => {
            editingCategory
              ? updateCategory(editingCategory.id, data)
              : createCategory(data);
            setEditingCategory(null);
          }}
          loading={loading}
        />
      </div>

      {/* Mobile Plus Button */}
      <div className="lg:hidden flex justify-end mb-4">
        <button
          onClick={() => setShowForm(true)}
          className="bg-[#ff5722] text-white p-3 rounded-full shadow-md hover:bg-orange-600 transition"
        >
          <FiPlus className="text-2xl" />
        </button>
      </div>

      {/* Category List */}
      <div
        data-aos="fade-down"
        className="w-full lg:w-2/3 overflow-x-auto"
      >
        {loading ? (
          <Loader />
        ) : (
          <>
            <CategoryList
              categories={categories}
              onEdit={(cat) => {
                setEditingCategory(cat);
                if (window.innerWidth < 1024) setShowForm(true);
              }}
              onDelete={(id) => deleteCategory(id)}
            />
            {/* Pagination Controls */}
            <div className="flex justify-center items-center gap-4 mt-4">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span>
                Page {currentPage} of {lastPage}
              </span>
              <button
                disabled={currentPage === lastPage}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile Popup Form */}
      {showForm && (
        <div className="fixed inset-0 bg-[#ff5722] bg-opacity-10 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-md relative">
            <button
              onClick={() => {
                setShowForm(false);
                setEditingCategory(null);
              }}
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
            >
              ✕
            </button>
            <CategoryForm
              key={editingCategory?.id || "new-mobile"}
              initialData={editingCategory || emptyCategory}
              onSubmit={(data) => {
                editingCategory
                  ? updateCategory(editingCategory.id, data)
                  : createCategory(data);
                setEditingCategory(null);
                setShowForm(false);
              }}
              loading={loading}
            />
          </div>
        </div>
      )}
    </div>
  );
}
