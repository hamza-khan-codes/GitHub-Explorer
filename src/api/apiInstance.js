import axios from "axios";


const apiInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: Number(import.meta.env.VITE_REQUEST_TIMEOUT) || 10000,
    headers: {
        'Content-Type': 'application/json',
    },
})

export default apiInstance

// Intersepter

apiInstance.interceptors.response.use((res) => res, async (error) => {
    console.error("API Error: " + error.response.status, "Error : " + error.message);
    return Promise.reject(error);
})