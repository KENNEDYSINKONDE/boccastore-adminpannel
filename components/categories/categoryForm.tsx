import React, { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export const CategoryForm = ({
  onSubmit,
  initialData,
  loading = false,
}: {
  onSubmit: (data: any) => void;
  initialData: { name: string; slug: string; description: string };
  loading?: boolean;
}) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
   <form
  onSubmit={handleSubmit}
  className="p-4 border rounded shadow-md bg-white w-full"
>
      <h2 className="text-xl font-semibold mb-4">
        {initialData?.id ? "Edit Category" : "Create New Category"}
      </h2>

      <Input
        label="Name"
        name="name"
        value={form.name}
        placeholder="Enter category name"
        onChange={handleChange}
        required
      />
      <Input
        label="Slug"
        name="slug"
        value={form.slug}
        placeholder="Optional slug"
        onChange={handleChange}
      />
      <Input
        label="Description"
        name="description"
        value={form.description}
        placeholder="Optional description"
        onChange={handleChange}
      />

      <Button
        label={initialData?.id ? "Update Category" : "Save Category"}
        loading={loading}
      />
    </form>
  );
};
