import { createContext, useState } from 'react';


export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Función para agregar un producto al carrito
  const addItem = (item, quantity) => {
    
    const itemExists = cart.find(prod => prod.id === item.id);

    if (itemExists) {
      
      setCart(cart.map(prod => 
        prod.id === item.id ? { ...prod, quantity: prod.quantity + quantity } : prod
      ));
    } else {
      
      setCart([...cart, { ...item, quantity }]);
    }
  };

  // Función para eliminar un solo producto por su ID
  const removeItem = (itemId) => {
    setCart(cart.filter(prod => prod.id !== itemId));
  };

  // Función para vaciar por completo el carrito
  const clearCart = () => {
    setCart([]);
  };

  // Calculamos la cantidad total
  const totalQuantity = cart.reduce((total, prod) => total + prod.quantity, 0);

  // Calculamos el precio total de la compra
  const totalPrice = cart.reduce((total, prod) => total + (prod.price * prod.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, totalQuantity, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};