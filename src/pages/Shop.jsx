import { products } from '../data/products';
import ProductList from '../components/ProductList/ProductList';

export default function Shop() {
    return (
        <section className="shop-page">
            <h1>Butikk</h1>
            <p>Utforsk vårt utvalg av sunne og smakfulle varer.</p>

            <ProductList products={products} />
        </section>
    );
}