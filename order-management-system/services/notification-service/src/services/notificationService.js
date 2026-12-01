const notifications = require("../data/notificationStore");

const createNotification = (notificationData) => {

    const { orderId, message, type } = notificationData;

    if (!orderId) {
        throw new Error("Order ID is required");
    }

    if (!message || !message.trim()) {
        throw new Error("Notification message is required");
    }

    const allowedTypes = [
        "ORDER_CREATED",
        "ORDER_STATUS_UPDATED"
    ];

    if (!allowedTypes.includes(type)) {
        throw new Error("Invalid notification type");
    }

    const notification = {
        id: notifications.length > 0
            ? Math.max(...notifications.map(n => n.id)) + 1
            : 1,

        orderId,
        message: message.trim(),
        type,
        status: "PROCESSED",
        createdAt: new Date().toISOString()
    };

    notifications.push(notification);

    console.log("Notification processed:", notification);

    return notification;
};

const getAllNotifications = () => {
    return notifications;
};

const getNotificationsByOrderId = (orderId) => {
    return notifications.filter(
        n => n.orderId === Number(orderId)
    );
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationsByOrderId
};