import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // 👈 backend URL
});

// Example calls
export const login = (data) => API.post("/auth/login", data);
export const changePassword = (data, token) =>
  API.post("/auth/change-password", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const createUser = (data) => API.post("/admin/create-user", data);

export default API;
