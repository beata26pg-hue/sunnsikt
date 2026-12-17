import { createContext, useState } from 'react';
export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    //currentItems - produkter i gandlekurv
    const addToCart = (product) => {
        setCartItems((currentItems) => {
            const existingProduct = currentItems.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return currentItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...currentItems, { ...product, quantity: 1 }];
        });
    };
    //reduce() går gjennom alle produktene og summerer antallet.
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        //deler state med alle komponentene som ligger innenfor Provide
        <CartContext.Provider value={{ cartItems, addToCart, totalItems }}>
            {children}
        </CartContext.Provider>
    )
}

