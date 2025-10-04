import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000",
});

axiosInstance.interceptors.request.use(
  (config) => {
    const storedToken = sessionStorage.getItem("accessToken");

    if (storedToken) {
      const accessToken = JSON.parse(storedToken);

      // Ensure headers object exists
      if (!config.headers) {
        config.headers = {};
      }

      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (err) => Promise.reject(err)
);

export default axiosInstance;

/* 
Key Changes Made:   

Fixed null handling:

First check if sessionStorage.getItem("accessToken") returns a value (not null)
Only then parse it with JSON.parse()


Fixed headers undefined issue:

Check if config.headers exists before trying to assign to it
If it doesn't exist, initialize it as an empty object

*/
