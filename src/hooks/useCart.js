import { useState, useCallback } from 'react';
import { cartService } from '../services/cart';

export const useCart = () => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addToCart = useCallback(async (itemId, quantity = 1) => {
    setLoading(true);
    setError(null);
    try {
      const result = await cartService.addToCart(itemId, quantity);
      setCart(result.cart);
      return result;
    } catch (err) {
      setError(err.message || 'Failed to add item');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await cartService.getCart();
      setCart(result);
      return result;
    } catch (err) {
      setError(err.message || 'Failed to fetch cart');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await cartService.clearCart();
      setCart({ items: [], totalPrice: 0 });
    } catch (err) {
      setError(err.message || 'Failed to clear cart');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { cart, loading, error, addToCart, getCart, clearCart };
};