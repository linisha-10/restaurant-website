  import { createContext, useContext, useState, useEffect } from "react";

  const CartContext = createContext();

  export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
      const stored = localStorage.getItem("cartItems");
      return stored ? JSON.parse(stored) : [];
    });

  //Count
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const clearCart = () => {
    setCartItems([]); 
  };

    useEffect(() => {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (dish) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.name === dish.name);
        if (existing) {
          return prev.map((item) =>
            item.name === dish.name
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          return [...prev, { ...dish, quantity: 1 }];
        }
      });
    };

    const updateQuantity = (name, amount) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.name === name
              ? { ...item, quantity: item.quantity + amount }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    };

    const removeFromCart = (name) => {
      setCartItems((prev) => prev.filter((item) => item.name !== name));
    };

    const cartTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return (
      <CartContext.Provider
        value={{ cartItems, addToCart, updateQuantity, removeFromCart, cartTotal ,  clearCart, cartItemCount }}
      >
        {children}
      </CartContext.Provider>
    );
  };

  export const useCart = () => useContext(CartContext);
