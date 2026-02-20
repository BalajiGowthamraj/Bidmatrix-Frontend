// src/api/auth.api.js

import API from "./axios";

export const loginUser = async (data) => {
  const response = await API.post("/auth/login", data);
  return response.data;
};

export const registerUser = async (data) => {
  const response = await API.post("/auth/register", data);
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("bidmatrix_user");
};

export const getProfile = async () => {
  const response = await API.get("/auth/profile");
  return response.data;
};
