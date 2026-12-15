
import './ProductCard.css';
export default function ({ product }) {
    return (
        <article className="product-card">
            <div className="product-image">
                <img
                    src={`${import.meta.env.BASE_URL}${product.image}`}
                    alt={product.name} />
            </div>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.amount}</p>
                <strong>{product.price}</strong>
                <span className="product-points">
                    +{product.points} poeng
                </span>
            </div>
        </article>
    )
}