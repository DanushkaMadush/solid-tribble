import { productApi } from "./api";

export const getProducts = async () => {
    const response = await productApi.get("/products");
    return response.data.data;
};

export const getProductById = async (id) => {
    const response = await productApi.get(`/products/${id}`);
    return response.data.data;
};