
import './ProductCard.css';
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext'


export default function ProductCard({ product, viewMode }) {
    const { addToCart } = useContext(CartContext);
    return (
        <div className="product-card">
            <Link
                to={`/produkt/${product.slug}`}
                className={` ${viewMode === 'list' ? 'product-card-list' : ''}`}
            >
                <div className="product-image">
                    <img
                        src={`${import.meta.env.BASE_URL}${product.image}`}
                        alt={product.name}
                    />
                </div>
            </Link>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.weight}</p>
                <span className="product-points">
                    +{product.points} poeng
                </span>
                <p className="product-price">{product.price} kr
                    <button type="button" onClick={() => addToCart(product)}>
                        <ShoppingCart />
                    </button>

                </p>


            </div>
        </div>
    );
}
