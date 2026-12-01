import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadOrders = async () => {

            try {
                const data = await getOrders();
                setOrders(data);

            } catch (error) {
                setError("Unable to load orders.");

            } finally {
                setLoading(false);
            }
        };

        loadOrders();

    }, []);

    if (loading) return <p>Loading orders...</p>;

    if (error) return <p className="error">{error}</p>;

    return (
        <div className="page">

            <h2>Order History</h2>

            {orders.length === 0 && (
                <p>No orders found.</p>
            )}

            {orders.map(order => (

                <div className="order-card" key={order.id}>

                    <h3>Order #{order.id}</h3>

                    <p>Status: <strong>{order.status}</strong></p>

                    <p>
                        Total: Rs. {order.totalAmount.toLocaleString()}
                    </p>

                    <p>
                        Date: {new Date(order.createdAt).toLocaleString()}
                    </p>

                    <h4>Items</h4>

                    {order.items.map(item => (
                        <p key={item.productId}>
                            {item.productName} × {item.quantity}
                        </p>
                    ))}

                </div>

            ))}

        </div>
    );
};

export default Orders;