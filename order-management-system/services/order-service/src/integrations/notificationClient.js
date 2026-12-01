const axios = require("axios");

const NOTIFICATION_SERVICE_URL =
    process.env.NOTIFICATION_SERVICE_URL;

const sendOrderCreatedNotification = async (order) => {
    try {
        const response = await axios.post(
            `${NOTIFICATION_SERVICE_URL}/api/notifications`,
            {
                orderId: order.id,
                type: "ORDER_CREATED",
                message: `Your order #${order.id} has been created successfully.`
            },
            {
                timeout: 3000
            }
        );

        return response.data;

    } catch (error) {
        console.error(
            "Failed to send order notification:",
            error.message
        );

        throw new Error("Notification Service unavailable");
    }
};

module.exports = {
    sendOrderCreatedNotification
};