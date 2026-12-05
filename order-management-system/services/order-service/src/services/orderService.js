const orderRepository = require("../repositories/orderRepository");

const productClient = require("../integrations/productClient");

const notificationClient = require("../integrations/notificationClient");

// Create order
const createOrder = async (orderData) => {

    const { items } = orderData;

    if (!Array.isArray(items) || items.length === 0) {
        const error = new Error("At least one order item is required");
        error.statusCode = 400;
        throw error;
    }

    // Validate IDs and quantities
    for (const item of items) {

        if (
            !Number.isInteger(Number(item.productId)) ||
            Number(item.productId) <= 0
        ) {
            const error = new Error("Invalid product ID");
            error.statusCode = 400;
            throw error;
        }

        if (
            !Number.isInteger(Number(item.quantity)) ||
            Number(item.quantity) <= 0
        ) {
            const error = new Error("Quantity must be greater than zero");
            error.statusCode = 400;
            throw error;
        }
    }

    // Prevent duplicate products
    const productIds = items.map(item => Number(item.productId));

    if (new Set(productIds).size !== productIds.length) {
        const error = new Error("Duplicate products are not allowed");
        error.statusCode = 400;
        throw error;
    }

    const orderItems = [];

    let totalCents = 0;

    // Retrieve product details
    for (const item of items) {

        let product;

        try {
            product = await productClient.getProductById(
                Number(item.productId)
            );
        } catch (error) {
            const serviceError = new Error(
                "Unable to communicate with Product Service"
            );
            serviceError.statusCode = 503;
            throw serviceError;
        }

        if (!product) {
            const error = new Error(
                `Product ${item.productId} not found`
            );
            error.statusCode = 400;
            throw error;
        }

        if (product.stock < Number(item.quantity)) {
            const error = new Error(
                `Insufficient stock for ${product.name}`
            );
            error.statusCode = 400;
            throw error;
        }

        // Calculate money using integer cents
        const unitPriceCents = Math.round(product.price * 100);

        const subtotalCents =
            unitPriceCents * Number(item.quantity);

        totalCents += subtotalCents;

        orderItems.push({
            productId: product.id,
            productName: product.name,
            quantity: Number(item.quantity),
            unitPrice: (unitPriceCents / 100).toFixed(2),
            subtotal: (subtotalCents / 100).toFixed(2)
        });
    }

    // Persist order and items in a single transaction
    const newOrder = await orderRepository.createOrder({
        totalAmount: (totalCents / 100).toFixed(2),
        items: orderItems
    });

    // Send notification only after the database transaction commits
    try {
        await notificationClient.sendOrderCreatedNotification(newOrder);
    } catch (error) {
        console.error("Notification delivery failed:", error.message);
    }

    return newOrder;
};

// Get all orders
const getAllOrders = async () => {
    return await orderRepository.getAllOrders();
};

// Get order by ID
const getOrderById = async (id) => {

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return null;
    }

    return await orderRepository.getOrderById(id);
};

// Update order status
const updateOrderStatus = async (id, status) => {

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return null;
    }

    const allowedStatuses = [
        "PENDING",
        "CONFIRMED",
        "PROCESSING",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED"
    ];

    if (!allowedStatuses.includes(status)) {
        const error = new Error("Invalid order status");
        error.statusCode = 400;
        throw error;
    }

    return await orderRepository.updateOrderStatus(id, status);
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrderStatus
};