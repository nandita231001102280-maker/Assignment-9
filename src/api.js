import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/blogs", timeout: 8000 });

export const getBlogs = () => api.get("");
export const addBlog = (blog) => api.post("", blog);
export const updateBlog = (id, blog) => api.put(`/${id}`, blog);
export const deleteBlog = (id) => api.delete(`/${id}`);
