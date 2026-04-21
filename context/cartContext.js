import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const adicionarItem = (produto) => {
    setCart(prev => [...prev, produto]);
  };

  return (
    <CartContext.Provider value={{ cart, adicionarItem }}>
      {children}
    </CartContext.Provider>
  );
}