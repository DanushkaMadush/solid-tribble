const pool = require("../config/database");

const mapNotification = (notification) => {
    return {
        id: Number(notification.id),
        orderId: Number(notification.order_id),
        type: notification.type,
        message: notification.message,
        status: notification.status,
        createdAt: notification.created_at
    };
};

const createNotification = async (notificationData) => {
    const query = `
        INSERT INTO public.notifications
        (
            order_id,
            type,
            message
        )
        VALUES ($1, $2, $3)
        RETURNING *;
    `;

    const values = [
        notificationData.orderId,
        notificationData.type,
        notificationData.message
    ];

    const result = await pool.query(query, values);

    return mapNotification(result.rows[0]);
};

const getAllNotifications = async () => {
    const query = `
        SELECT *
        FROM public.notifications
        ORDER BY created_at DESC;
    `;

    const result = await pool.query(query);

    return result.rows.map(mapNotification);
};

const getNotificationsByOrderId = async (orderId) => {
    const query = `
        SELECT *
        FROM public.notifications
        WHERE order_id = $1
        ORDER BY created_at DESC;
    `;

    const result = await pool.query(query, [orderId]);

    return result.rows.map(mapNotification);
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationsByOrderId
};