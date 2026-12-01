import { useEffect, useState } from "react";

import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";

const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadProducts = async () => {

            try {
                const data = await getProducts();
                setProducts(data);

            } catch (error) {
                setError("Unable to load products.");

            } finally {
                setLoading(false);
            }
        };

        loadProducts();

    }, []);

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    return (
        <div className="page">

            <h2>Available Products</h2>

            <div className="product-grid">

                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
};

export default Products;