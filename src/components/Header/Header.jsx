import './Header.css';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import Search from '../Search/search';
import { NavLink, Link } from 'react-router-dom';
import { Heart, Store, ShoppingCart, CalendarCheckIcon, LucideStar } from 'lucide-react';

export default function Header({ searchTerm, onSearchChange }) {
    const { cartItems } = useContext(CartContext);
    const { totalItems } = useContext(CartContext);
    return (
        <header className="site-header">
            <div className="header-inner">

                <Link to="/" className="logo">
                    <img src="/sunnsykt/logo.svg" alt="" />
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
                    <Link to="/handlekurv" className="cart-link">
                        <ShoppingCart />
                        <span>{totalItems}</span>
                    </Link>
                    <button type="button" aria-label="Favoritter">
                        <Heart color='#BA1108' />
                    </button>
                </div>



            </div>
        </header>
    )
}