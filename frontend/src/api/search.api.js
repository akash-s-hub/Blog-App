import api from "./axios";

export const searchPosts = async (q) => {
  const res = await api.get("/search", { params: { q } });
  return res.data;
};
