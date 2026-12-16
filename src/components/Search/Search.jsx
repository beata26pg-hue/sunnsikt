import './Search.css'

export default function Search({ searchTerm, onSearchChange }) {
    return (
        <div className="search">
            <input
                type="search"
                placeholder="Søk etter produkter ..."
                aria-label="Søk etter produkter"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
            />

        </div>
    )
}