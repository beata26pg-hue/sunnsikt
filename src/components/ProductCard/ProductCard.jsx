
import './ProductCard.css';
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react';


export default function ProductCard({ product, viewMode }) {
    return (
        <Link
            to={`/produkt/${product.slug}`}
            className={`product-card ${viewMode === 'list' ? 'product-card-list' : ''}`}>
            <div className="product-image">
                <img
                    src={`${import.meta.env.BASE_URL}${product.image}`}
                    alt={product.name}
                />
            </div>

            <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.weight}</p>
                <span className="product-points">
                    +{product.points} poeng
                </span>
                <p className="product-price">{product.price} kr  <ShoppingCart /></p>


            </div>
        </Link>
    );
}
