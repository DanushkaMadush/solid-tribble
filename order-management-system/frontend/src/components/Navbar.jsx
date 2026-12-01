import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {

    const { cartCount } = useCart();

    return (
        <nav className="navbar">
            <Link to="/" className="brand">
                Order Management
            </Link>

            <div className="nav-links">
                <Link to="/">Products</Link>

                <Link to="/cart">
                    Cart ({cartCount})
                </Link>

                <Link to="/orders">Orders</Link>

                <Link to="/notifications">Notifications</Link>
            </div>
        </nav>
    );
};

export default Navbar;