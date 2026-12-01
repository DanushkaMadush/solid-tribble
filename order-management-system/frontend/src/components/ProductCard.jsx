import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {

    const { addToCart } = useCart();

    return (
        <div className="product-card">

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <h4>
                Rs. {product.price.toLocaleString()}
            </h4>

            <p>Available stock: {product.stock}</p>

            <button
                disabled={product.stock <= 0}
                onClick={() => addToCart(product)}
            >
                {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

        </div>
    );
};

export default ProductCard;