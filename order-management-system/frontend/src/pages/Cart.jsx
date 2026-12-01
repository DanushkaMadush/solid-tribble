import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orderService";

const Cart = () => {

    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal
    } = useCart();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleCheckout = async () => {

        try {

            setLoading(true);
            setMessage("");
            setError("");

            const orderItems = cartItems.map(item => ({
                productId: item.id,
                quantity: item.quantity
            }));

            const order = await createOrder(orderItems);

            clearCart();

            setMessage(
                `Order #${order.id} created successfully! Total: Rs. ${order.totalAmount.toLocaleString()}`
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to create order."
            );

        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="page">
                <h2>Your Cart</h2>
                <p>Your shopping cart is empty.</p>

                {message && (
                    <p className="success">{message}</p>
                )}
            </div>
        );
    }

    return (
        <div className="page">

            <h2>Shopping Cart</h2>

            {cartItems.map(item => (

                <div className="cart-item" key={item.id}>

                    <div>
                        <h3>{item.name}</h3>

                        <p>
                            Rs. {item.price.toLocaleString()}
                        </p>
                    </div>

                    <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={e =>
                            updateQuantity(
                                item.id,
                                Number(e.target.value)
                            )
                        }
                    />

                    <button
                        className="danger"
                        onClick={() => removeFromCart(item.id)}
                    >
                        Remove
                    </button>

                </div>
            ))}

            <h3>
                Total: Rs. {cartTotal.toLocaleString()}
            </h3>

            <button
                disabled={loading}
                onClick={handleCheckout}
            >
                {loading ? "Processing..." : "Place Order"}
            </button>

            {message && (
                <p className="success">{message}</p>
            )}

            {error && (
                <p className="error">{error}</p>
            )}

        </div>
    );
};

export default Cart;