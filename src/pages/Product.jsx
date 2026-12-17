
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import Hero from '../components/Hero/Hero';
import { Plus, Minus } from 'lucide-react'
import { useState } from 'react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';


export default function Product() {
    const { addToCart } = useContext(CartContext)

    const { slug } = useParams();
    const [quantity, setQuantity] = useState(1);

    const product = products.find(
        (product) => product.slug === slug
    );

    if (!product) {
        return <h1>Produktet ble ikke funnet</h1>;
    }
    function getMascotImage(points) {
        if (points >= 12) return "mascot/love.webp";
        if (points >= 10) return "mascot/good-job.webp";
        if (points >= 4) return "mascot/healthy.webp";
        if (points >= 2) return "mascot/alarm.webp";

        return "mascot/nervous.webp";
    }
    function getMascotMessage(points) {
        if (points >= 12) return "Oi! Dette var sunnsykt bra! ❤️";
        if (points >= 10) return "Godt valg! Du er på rett spor!";
        if (points >= 4) return "Her snakker vi gode vaner!";
        if (points >= 2) return "Jeg skal prøve å ikke ta dette personlig.";

        return "Jeg er bare en liten maskot. Jeg kan ikke redde alle.";
    }

    return (
        <section className="product-details">
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}${getMascotImage(product.points)}`}
                alt="Maskoten ønsker velkommen"
                message={getMascotMessage(product.points)}
            />
            <img
                src={`${import.meta.env.BASE_URL}${product.image}`}
                alt={product.name}
            />
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <strong>{product.price} kr</strong>
            <p>{product.weight}</p>
            <p>+{product.points} poeng</p>
            <div className="quantity-selector">
                <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                >
                    <Minus />
                </button>

                <span>{quantity}</span>

                <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                >
                    <Plus />
                </button>
            </div>

            <button type="button" onClick={() => addToCart(product)}>
                Legg i handlekurv
            </button>
        </section>
    );
}
