import { useState } from 'react';
import { products, categories } from '../data/products';
import ProductList from '../components/ProductList/ProductList';
import Hero from '../components/Hero/Hero';
import { useOutletContext } from 'react-router-dom';
import { List, LayoutGrid, Search } from 'lucide-react';

export default function Shop() {
    const [viewMode, setViewMode] = useState('grid');
    const [sortOrder, setSortOrder] = useState('default');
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

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortOrder) {
            case 'price-asc':
                return a.price - b.price;

            case 'price-desc':
                return b.price - a.price;

            case 'name-asc':
                return a.name.localeCompare(b.name, 'nb');

            case 'name-desc':
                return b.name.localeCompare(a.name, 'nb');

            default:
                return 0;
        }
    });

    return (
        <section className="shop-page">
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}mascot/basket.webp`}
                alt="Maskoten ønsker velkommen"
            />
            <div className="container shop">
                <div className="filter">
                    <Search />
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
                <div className="products">

                    <div className="view-toggle">
                        <p className="product-count">
                            {sortedProducts.length} produkter
                        </p>
                        <select
                            value={sortOrder}
                            onChange={(event) => setSortOrder(event.target.value)}
                            aria-label="Sorter produkter"
                        >
                            <option value="default">Standard sortering</option>
                            <option value="price-asc">Pris: lavest først</option>
                            <option value="price-desc">Pris: høyest først</option>
                            <option value="name-asc">Navn: A–Å</option>
                            <option value="name-desc">Navn: Å–A</option>
                        </select>
                        <button
                            type="button"
                            className={viewMode === 'grid' ? 'active' : ''}
                            onClick={() => setViewMode('grid')}
                            aria-label="Gridvisning"
                            aria-pressed={viewMode === 'grid'}
                        >
                            <LayoutGrid />
                        </button>

                        <button
                            type="button"
                            className={viewMode === 'list' ? 'active' : ''}
                            onClick={() => setViewMode('list')}
                            aria-label="Listevisning"
                            aria-pressed={viewMode === 'list'}
                        >
                            <List />
                        </button>
                    </div>


                    {sortedProducts.length > 0 ? (
                        <ProductList
                            products={sortedProducts}
                            viewMode={viewMode}
                        />
                    ) : (
                        <div className="no-products">
                            <h3>Vi fant ingen produkter!</h3>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}