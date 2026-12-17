import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Plus, Minus } from 'lucide-react'

export default function Cart() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity
    } = useContext(CartContext);
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-page">
            <h1>Handlekurv</h1>

            {cartItems.length === 0 ? (
                <p>Handlekurven er tom.</p>
            ) : (
                cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                        <img
                            src={`${import.meta.env.BASE_URL}${item.image}`}
                            alt={item.name}
                            width="100"
                        />

                        <div>
                            <h3>{item.name}</h3>
                            <p>{item.price} kr</p>
                        </div>

                        <div>
                            <button
                                onClick={() =>
                                    updateQuantity(item.id, item.quantity - 1)
                                }
                            >
                                <Minus />
                            </button>

                            <span>{item.quantity}</span>

                            <button
                                onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                }
                            >
                                <Plus />
                            </button>
                        </div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                        >
                            Fjern
                        </button>
                        <p>
                            Delsum: {(item.price * item.quantity).toFixed(2)} kr
                        </p>
                    </div>
                ))
            )}
            <div className="cart-total">
                <h2>Totalt: {totalPrice.toFixed(2)} kr</h2>
            </div>
        </div>
    );
}