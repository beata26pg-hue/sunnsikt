import { products } from '../data/products';
import ProductList from '../components/ProductList/ProductList';
import Hero from '../components/Hero/Hero';

export default function Shop() {
    return (
        <section className="shop-page">
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}mascot/salad.webp`}
                alt="Maskoten ønsker velkommen"
            />
            <div className="container shop">
                <div className="filter">
                    Her kommer filter
                </div>
                <ProductList products={products} />
            </div>

        </section>
    );
}