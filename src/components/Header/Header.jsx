import Search from '../Search/search';
import './Header.css';
import { NavLink, Link } from 'react-router-dom';
import { LucideStar } from 'lucide-react';
import { Heart, Store, ShoppingCart, CalendarCheckIcon } from 'lucide-react';

export default function Header({ searchTerm, onSearchChange }) {
    return (
        <header className="site-header">
            <div className="header-inner">

                <Link to="/" className="logo">
                    <img src="./logo.svg" alt="" />
                </Link>

                <nav className="main-nav">
                    <NavLink to="/butikk"><Store />Butikk</NavLink>
                    <NavLink to="/arrangementer"><CalendarCheckIcon />Arrangementer</NavLink>
                    <NavLink className="yellow" to="/om-oss"><LucideStar />Dagens overaskelse</NavLink>
                </nav>
                <div className="nav-action">
                    <Search
                        searchTerm={searchTerm}
                        onSearchChange={onSearchChange}
                    />
                    <ShoppingCart />
                    <button type="button" aria-label="Favoritter">
                        <Heart color='#BA1108' />
                    </button>
                </div>



            </div>
        </header>
    )
}