import './ProductList.css'
import ProductCard from "../ProductCard/ProductCard";

export default function ProductList({ products }) {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    );
}