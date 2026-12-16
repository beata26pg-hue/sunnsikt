import { useState } from 'react';
import { products, categories } from '../data/products';
import ProductList from '../components/ProductList/ProductList';
import Hero from '../components/Hero/Hero';
import { useOutletContext } from 'react-router-dom';

export default function Shop() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const { searchTerm } = useOutletContext();

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
            selectedCategory === 'all' ||
            product.categorySlug === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });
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
                    <label htmlFor="category-filter">
                        Velg kategori
                    </label>
                    <select name="category-filter" id="category-filter"
                        value={selectedCategory}
                        onChange={(event) =>
                            setSelectedCategory(event.target.value)
                        }
                    >
                        <option value="all">Alle kategorier</option>
                        {categories.map((category) => (
                            <option
                                key={category.slug}
                                value={category.slug}>
                                {category.name}
                            </option>
                        )
                        )}
                    </select>
                </div>
                <ProductList products={filteredProducts} />
            </div>

        </section>
    );
}