import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, authHeader } = useAuth();

  const fetchCart = async () => {
    if (!user) { setCartItems([]); return; }
    try {
      setLoading(true);
      const { data } = await axios.get('/api/cart', authHeader());
      setCartItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (product, size = '', quantity = 1) => {
    if (!user) return false;
    try {
      await axios.post('/api/cart', {
        productId: product._id,
        title: product.title,
        description: product.description,
        mainImg: product.mainImg,
        sizes: size,
        quantity,
        price: product.price,
        discount: product.discount,
      }, authHeader());
      await fetchCart();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      await axios.delete(`/api/cart/${itemId}`, authHeader());
      setCartItems(prev => prev.filter(i => i._id !== itemId));
    } catch (err) { console.error(err); }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      const { data } = await axios.put(`/api/cart/${itemId}`, { quantity }, authHeader());
      setCartItems(prev => prev.map(i => i._id === itemId ? data : i));
    } catch (err) { console.error(err); }
  };

  const clearCart = async () => {
    try {
      await axios.delete('/api/cart/clear', authHeader());
      setCartItems([]);
    } catch (err) { console.error(err); }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => {
    const discounted = item.price * (1 - item.discount / 100);
    return acc + discounted * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ cartItems, cartCount, cartTotal, loading, addToCart, removeFromCart, updateQuantity, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
