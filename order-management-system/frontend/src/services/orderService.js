import { orderApi } from "./api";

export const createOrder = async (items) => {
    const response = await orderApi.post("/orders", {
        items
    });

    return response.data.data;
};

export const getOrders = async () => {
    const response = await orderApi.get("/orders");
    return response.data.data;
};

export const getOrderById = async (id) => {
    const response = await orderApi.get(`/orders/${id}`);
    return response.data.data;
};