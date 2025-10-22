import axiosInstance from "./axiosConfig";

export const register = async (data) => {
  try {
    const response = await axiosInstance.post("auth/register", data);
    return response.data;
  } catch (error) {
    console.log("Register Error:", error.response?.data || error.message);
    throw error;
  }
};

export const login = async (data) => {
  try {
    const response = await axiosInstance.post("auth/login", data);
    return response.data;
  } catch (error) {
    console.log("Login Error:", error.response?.data || error.message);
    throw error;
  }
};
