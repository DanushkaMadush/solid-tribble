const notificationService = require("../services/notificationService");

const createNotification = async (req, res) => {
    try {
        const notification = await notificationService.createNotification(
            req.body
        );

        return res.status(201).json({
            message: "Notification created successfully.",
            data: notification
        });
    } catch (error) {
        console.error("Create notification error:", error);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode
                ? error.message
                : "Failed to create notification."
        });
    }
};

const getAllNotifications = async (req, res) => {
    try {
        const notifications =
            await notificationService.getAllNotifications();

        return res.status(200).json({
            data: notifications
        });
    } catch (error) {
        console.error("Get notifications error:", error);

        return res.status(500).json({
            message: "Failed to retrieve notifications."
        });
    }
};

const getNotificationsByOrderId = async (req, res) => {
    try {
        const notifications =
            await notificationService.getNotificationsByOrderId(
                req.params.orderId
            );

        return res.status(200).json({
            data: notifications
        });
    } catch (error) {
        console.error("Get order notifications error:", error);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode
                ? error.message
                : "Failed to retrieve order notifications."
        });
    }
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationsByOrderId
};