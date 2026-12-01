import { notificationApi } from "./api";

export const getNotifications = async () => {
    const response = await notificationApi.get("/notifications");
    return response.data.data;
};

export const getNotificationsByOrderId = async (orderId) => {
    const response = await notificationApi.get(
        `/notifications/order/${orderId}`
    );

    return response.data.data;
};