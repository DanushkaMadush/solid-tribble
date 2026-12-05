const notificationRepository = require("../repositories/notificationRepository");

const ALLOWED_TYPES = [
    "ORDER_CREATED",
    "ORDER_STATUS_UPDATED"
];

const createNotification = async (notificationData) => {
    const { orderId, type, message } = notificationData;

    if (!Number.isInteger(Number(orderId)) || Number(orderId) <= 0) {
        const error = new Error("A valid orderId is required.");
        error.statusCode = 400;
        throw error;
    }

    if (!ALLOWED_TYPES.includes(type)) {
        const error = new Error("Invalid notification type.");
        error.statusCode = 400;
        throw error;
    }

    if (typeof message !== "string" || !message.trim()) {
        const error = new Error("Notification message is required.");
        error.statusCode = 400;
        throw error;
    }

    const notification = await notificationRepository.createNotification({
        orderId: Number(orderId),
        type,
        message: message.trim()
    });

    console.log("Notification processed:", notification);

    return notification;
};

const getAllNotifications = async () => {
    return await notificationRepository.getAllNotifications();
};

const getNotificationsByOrderId = async (orderId) => {
    if (!Number.isInteger(Number(orderId)) || Number(orderId) <= 0) {
        const error = new Error("A valid orderId is required.");
        error.statusCode = 400;
        throw error;
    }

    return await notificationRepository.getNotificationsByOrderId(
        Number(orderId)
    );
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationsByOrderId
};