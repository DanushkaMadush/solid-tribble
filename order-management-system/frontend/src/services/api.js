import axios from "axios";

export const productApi = axios.create({
    baseURL: import.meta.env.VITE_PRODUCT_API_URL,
    timeout: 5000
});

export const orderApi = axios.create({
    baseURL: import.meta.env.VITE_ORDER_API_URL,
    timeout: 5000
});

export const notificationApi = axios.create({
    baseURL: import.meta.env.VITE_NOTIFICATION_API_URL,
    timeout: 5000
});