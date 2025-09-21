import axios from "axios";
export const API = axios.create({
  baseURL: "http://localhost:8080/api"
});
const API_BASE = "http://localhost:8080/api"; 

const api = {
  getVillages: async (filters) => {
    const res = await axios.get(`${API_BASE}/villages`, { params: filters });
    return res.data;
  },
  getClaims: async (filters) => {
    const res = await axios.get(`${API_BASE}/claims`, { params: filters });
    return res.data;
  },
  getAssets: async (filters) => {
    const res = await axios.get(`${API_BASE}/assets`, { params: filters });
    return res.data;
  },
  getStats: async (filters) => {
    const res = await axios.get(`${API_BASE}/stats/summary`, { params: filters });
    return res.data;
  },
};

export default api;
