const productRepository = require("../repositories/productRepository");

const getAllProducts = async () => {

    return await productRepository.getAll();
};

const getProductById = async (id) => {

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return null;
    }

    return await productRepository.getById(id);
};

const createProduct = async (productData) => {

    const { name, description, price, stock } = productData;

    if (!name || typeof name !== "string" || !name.trim()) {
        throw new Error("Product name is required");
    }

    if (
        price === undefined ||
        !Number.isFinite(Number(price)) ||
        Number(price) <= 0
    ) {
        throw new Error("Price must be greater than zero");
    }

    if (
        stock === undefined ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
    ) {
        throw new Error("Stock must be a non-negative integer");
    }

    return await productRepository.create({
        name: name.trim(),
        description: description || "",
        price: Number(price),
        stock: Number(stock)
    });
};

const updateProduct = async (id, productData) => {

    const product = await getProductById(id);

    if (!product) {
        return null;
    }

    if (productData.name !== undefined) {
        if (
            typeof productData.name !== "string" ||
            !productData.name.trim()
        ) {
            throw new Error("Product name cannot be empty");
        }
    }

    if (productData.price !== undefined) {
        if (
            !Number.isFinite(Number(productData.price)) ||
            Number(productData.price) <= 0
        ) {
            throw new Error("Price must be greater than zero");
        }
    }

    if (productData.stock !== undefined) {
        if (
            !Number.isInteger(Number(productData.stock)) ||
            Number(productData.stock) < 0
        ) {
            throw new Error("Stock must be a non-negative integer");
        }
    }

    const allowedFields = ["name", "description", "price", "stock"];

    const updates = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(productData, field)) {
            updates[field] = productData[field];
        }
    }

    if (updates.name !== undefined) {
        updates.name = updates.name.trim();
    }

    if (updates.price !== undefined) {
        updates.price = Number(updates.price);
    }

    if (updates.stock !== undefined) {
        updates.stock = Number(updates.stock);
    }

    if (updates.description !== undefined &&
        updates.description !== null &&
        typeof updates.description !== "string") {
        throw new Error("Description must be a string or null");
    }

    return await productRepository.update(id, updates);
};

const deleteProduct = async (id) => {

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return false;
    }

    return await productRepository.remove(id);
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};