import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://api.example.com", // 👈 apna API base url
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // yahan token bhi add kar sakte ho
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
