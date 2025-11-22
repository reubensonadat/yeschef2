import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // This effect runs ONCE when the app first loads
  // It tries to load the cart from browser's local storage
  useEffect(() => {
    const loadCartFromStorage = () => {
      try {
        const savedCart = localStorage.getItem('yeschef-cart');
        if (savedCart) {
          // We found saved cart, let's parse it and use it
          const parsedCart = JSON.parse(savedCart);
          // Make sure it's an array before setting state
          if (Array.isArray(parsedCart)) {
            setCartItems(parsedCart);
            console.log("Cart loaded from localStorage:", parsedCart);
          } else {
            console.warn("Invalid cart data found in localStorage, starting with empty cart.");
          }
        }
      } catch (error) {
        // If anything goes wrong, log the error and start with an empty cart
        console.error("Failed to load cart from localStorage:", error);
      }
    };

    loadCartFromStorage();
  }, []); // The empty array [] means this effect only runs once on mount

  // This effect runs EVERY TIME the cartItems state changes
  // It saves the current cart to browser's local storage
  useEffect(() => {
    const saveCartToStorage = () => {
      try {
        // Only save if the cart is not empty, or if it was previously empty
        // This prevents unnecessary writes
        const stringifiedCart = JSON.stringify(cartItems);
        localStorage.setItem('yeschef-cart', stringifiedCart);
        console.log("Cart saved to localStorage:", cartItems);
      } catch (error) {
        console.error("Failed to save cart to localStorage:", error);
      }
    };

    saveCartToStorage();
  }, [cartItems]); // The [cartItems] means this effect runs whenever cartItems changes

  // --- All your cart functions remain the same ---
  const addToCart = (item, quantity = 1) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCartItems(
        cartItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity }]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(
        cartItems.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};