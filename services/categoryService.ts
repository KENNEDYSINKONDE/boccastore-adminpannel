import API_URLS from "@/config/api";

  export const CategoryService = {
  async list() {
    const res = await fetch(API_URLS.CATEGORIES);
    if (!res.ok) throw new Error("Failed to fetch categories");
    const json = await res.json();
    return json.data || json; // normalize response
  },
  


  async get(id: number) {
    const res = await fetch(`${API_URLS.CATEGORIES}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch category");
    return res.json();
  },
  async create(data: any) {
    const res = await fetch(API_URLS.CATEGORIES, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async update(id: number, data: any) {
    const res = await fetch(`${API_URLS.CATEGORIES}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async remove(id: number) {
    const res = await fetch(`${API_URLS.CATEGORIES}/${id}`, {
      method: "DELETE",
    });
    return res.json();
  },
};
