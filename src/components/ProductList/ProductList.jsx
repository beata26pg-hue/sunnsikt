import './ProductList.css'
import ProductCard from "../ProductCard/ProductCard";

export default function ProductList({ products, viewMode, onProductHover }) {
    return (
        <div className={`product-grid ${viewMode === 'list' ? 'product-list-view' : ''}`}>

            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    viewMode={viewMode}
                    onMouseEnter={() => onProductHover(product)}
                    onMouseLeave={() => onProductHover(null)}
                />
            ))}
        </div>
    );
}