import api from "./axios";

// Categories
export const createCategory = async (age) => {
  const res = await api.post("/categories", { age });
  return res.data;
};

export const getCategories = async () => {
  const res = await api.get("/categories");
  return res.data;
};

// Subcategories
export const getSubcategoriesByCategory = async (categoryId) => {
  const res = await api.get(`/categories/${categoryId}/subcategories`);
  return res.data;
};

export const createSubcategory = async ({ categoryId, name }) => {
  const res = await api.post("/subcategories", { categoryId, name });
  return res.data;
};

// Products
export const createProduct = async (formData) => {
  const res = await api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const getProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const deleteProduct = async (id) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};

export const updateProduct = async (id, updates) => {
  const res = await api.put(`/products/${id}`, updates);
  return res.data;
};


