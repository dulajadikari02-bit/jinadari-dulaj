import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const API_URL = 'http://localhost:5001/api/cart';

  const getUserEmail = () => localStorage.getItem('userEmail');
  const isUserLoggedIn = () => !!localStorage.getItem('userToken') || !!localStorage.getItem('adminToken');

  const fetchCart = async () => {
    if (!isUserLoggedIn() || !getUserEmail()) {
      setCart([]); 
      return;
    }
    
    try {
      const response = await axios.get(`${API_URL}/${getUserEmail()}`);
      setCart(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (product, size, color, quantity = 1) => {
    if (!isUserLoggedIn() || !getUserEmail()) {
      window.dispatchEvent(new Event('open-auth-drawer'));
      return; 
    }

    try {
      const numericPrice = typeof product.price === 'string' 
        ? parseFloat(product.price.replace(/[^0-9.]/g, '')) 
        : product.price;

      const payload = {
        userId: getUserEmail(),
        productId: product.id,
        productName: product.name,
        size: size,
        color: color,
        quantity: quantity,
        price: numericPrice,
        imageUrl: product.image || product.imageMain
      };

      await axios.post(`${API_URL}/add`, payload);
      await fetchCart();
      setIsCartOpen(true);

    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await axios.delete(`${API_URL}/remove/${cartItemId}`);
      await fetchCart();
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const clearCart = async () => {
    if (!getUserEmail()) return;
    try {
      await axios.delete(`${API_URL}/clear/${getUserEmail()}`);
      setCart([]); 
    } catch (error) {
      console.error("Error clearing cart:", error);
      setCart([]); 
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isCartOpen, setIsCartOpen, getCartTotal, fetchCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}