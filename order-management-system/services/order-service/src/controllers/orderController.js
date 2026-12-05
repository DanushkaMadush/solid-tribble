const orderService = require("../services/orderService");

const createOrder = async (req, res) => {
    try {

        const order = await orderService.createOrder(req.body);

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order
        });

    } catch (error) {

        console.error("Create order failed:", error.message);

        res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Failed to create order"
        });
    }
};

const getAllOrders = async (req, res) => {
    try {

        const orders = await orderService.getAllOrders();

        res.status(200).json({
            success: true,
            data: orders
        });

    } catch (error) {

        console.error("Get orders failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve orders"
        });
    }
};

const getOrderById = async (req, res) => {
    try {

        const order = await orderService.getOrderById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            data: order
        });

    } catch (error) {

        console.error("Get order failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve order"
        });
    }
};

const updateOrderStatus = async (req, res) => {
    try {

        const order = await orderService.updateOrderStatus(
            req.params.id,
            req.body.status
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: order
        });

    } catch (error) {

        console.error("Update order failed:", error.message);

        res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Failed to update order"
        });
    }
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrderStatus
};