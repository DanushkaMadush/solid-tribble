import { useEffect, useState } from "react";
import { getNotifications } from "../services/notificationService";

const Notifications = () => {

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadNotifications = async () => {

            try {
                const data = await getNotifications();
                setNotifications(data);

            } catch (error) {
                setError("Unable to load notifications.");

            } finally {
                setLoading(false);
            }
        };

        loadNotifications();

    }, []);

    if (loading) return <p>Loading notifications...</p>;

    if (error) return <p className="error">{error}</p>;

    return (
        <div className="page">

            <h2>Notifications</h2>

            {notifications.length === 0 && (
                <p>No notifications available.</p>
            )}

            {notifications.map(notification => (

                <div
                    className="notification-card"
                    key={notification.id}
                >

                    <h3>{notification.type}</h3>

                    <p>{notification.message}</p>

                    <small>
                        Order ID: {notification.orderId}
                    </small>

                    <br />

                    <small>
                        Status: {notification.status}
                    </small>

                </div>

            ))}

        </div>
    );
};

export default Notifications;