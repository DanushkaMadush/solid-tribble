
const notificationService = require("../services/notificationService");

const createNotification = (req, res) => {
    try {
        const notification = notificationService.createNotification(
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Notification processed successfully",
            data: notification
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getAllNotifications = (req, res) => {

    const notifications = notificationService.getAllNotifications();

    res.status(200).json({
        success: true,
        data: notifications
    });
};

const getNotificationsByOrderId = (req, res) => {

    const notifications =
        notificationService.getNotificationsByOrderId(
            req.params.orderId
        );

    res.status(200).json({
        success: true,
        data: notifications
    });
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationsByOrderId
};