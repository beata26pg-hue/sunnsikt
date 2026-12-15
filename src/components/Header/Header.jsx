import './header.css';
import { NavLink, Link } from 'react-router-dom';

export default function Header() {
    return (
        <header className="site-header">
            <div className="header-inner">

                <Link to="/" className="logo">
                    <img src="./icons.svg" alt="" />
                    <span>Sunnsykt godt</span>
                </Link>

                <nav className="main-nav">
                    <NavLink to="/butikk">Butikk</NavLink>
                    <NavLink to="/oppskrifter">Oppskrifter</NavLink>
                    <NavLink to="/om-oss">Om oss</NavLink>
                </nav>

                <div className="header-actions">
                    <input
                        type="search"
                        placeholder="Søk etter produkter ..."
                        aria-label="Søk etter produkter"
                    />

                    <button type="button" aria-label="Favoritter">
                        ♡
                    </button>

                    <Link to="/handlekurv" className="cart-link">
                        🛒
                        <span className="cart-count">0</span>
                    </Link>
                </div>

            </div>
        </header>
    )
}