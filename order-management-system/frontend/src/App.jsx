import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Notifications from "./pages/Notifications";

import { CartProvider } from "./context/CartContext";

function App() {

    return (

        <CartProvider>

            <BrowserRouter>

                <Navbar />

                <Routes>

                    <Route path="/" element={<Products />} />

                    <Route path="/cart" element={<Cart />} />

                    <Route path="/orders" element={<Orders />} />

                    <Route
                        path="/notifications"
                        element={<Notifications />}
                    />

                </Routes>

            </BrowserRouter>

        </CartProvider>
    );
}

export default App;