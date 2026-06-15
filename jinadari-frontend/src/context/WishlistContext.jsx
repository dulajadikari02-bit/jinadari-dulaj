import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const API_URL = 'http://localhost:8081/api/wishlist';

  const getUserEmail = () => localStorage.getItem('userEmail');
  const isUserLoggedIn = () => !!localStorage.getItem('userToken') || !!localStorage.getItem('adminToken');

  const fetchWishlist = async () => {
    if (!isUserLoggedIn() || !getUserEmail()) {
      setWishlist([]);
      return;
    }
    try {
      const response = await axios.get(`${API_URL}/${getUserEmail()}`);
      setWishlist(response.data);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

 
  const toggleWishlist = async (product) => {
    if (!isUserLoggedIn() || !getUserEmail()) {
      window.dispatchEvent(new Event('open-auth-drawer')); 
      return;
    }

    try {
      const payload = {
        userEmail: getUserEmail(),
        productId: product.id,
        productName: product.name || product.title,
        price: product.price,
        imageUrl: product.image || product.imageMain || product.imageUrl
      };

      await axios.post(`${API_URL}/toggle`, payload);
      await fetchWishlist(); 
    } catch (error) {
      console.error("Error toggling wishlist:", error);
    }
  };

 
  const removeFromWishlist = async (id) => {
    try {
      await axios.delete(`${API_URL}/remove/${id}`);
      await fetchWishlist();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

 
  const isInWishlist = (productId) => {
    return wishlist.some(item => String(item.productId) === String(productId));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, removeFromWishlist, isInWishlist, fetchWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}