import api from "./axios";

export const getCategories = async (params = {}) => {
  const res = await api.get("/categories", { params });
  return res.data?.data ?? [];
};

export default { getCategories };


