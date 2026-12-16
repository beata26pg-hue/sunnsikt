import Search from '../Search/search';
import './Header.css';
import { NavLink, Link } from 'react-router-dom';

export default function Header({ searchTerm, onSearchChange }) {
    return (
        <header className="site-header">
            <div className="header-inner">

                <Link to="/" className="logo">
                    <img src="./logo.svg" alt="" />
                </Link>

                <nav className="main-nav">
                    <NavLink to="/butikk">Butikk</NavLink>
                    <NavLink to="/oppskrifter">Oppskrifter</NavLink>
                    <NavLink to="/om-oss">Om oss</NavLink>
                </nav>
                <Search
                    searchTerm={searchTerm}
                    onSearchChange={onSearchChange}
                />
                <button type="button" aria-label="Favoritter">
                    ♡
                </button>


            </div>
        </header>
    )
}