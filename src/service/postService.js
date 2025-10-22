import axiosInstance from "./axiosConfig";

export const createPost = async (data) => {
  const response = await axiosInstance.post("posts", data);
  return response.data;
};

export const getPosts = async () => {
  const response = await axiosInstance.get("posts");
  return response.data;
};

export const deletePost = async (id) => {
  const response = await axiosInstance.delete(`posts/${id}`);
  return response.data;
};
