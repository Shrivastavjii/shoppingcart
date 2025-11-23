import API_CLIENT from './api';

export const cartService = {
  addToCart: async (itemId, quantity = 1) => {
    const response = await API_CLIENT.post('/carts', { itemId, quantity });
    return response.data;
  },

  getCart: async () => {
    const response = await API_CLIENT.get('/carts');
    return response.data;
  },

  removeFromCart: async (itemId) => {
    const response = await API_CLIENT.delete('/carts', {
      data: { itemId },
    });
    return response.data;
  },

  clearCart: async () => {
    const response = await API_CLIENT.delete('/carts/clear');
    return response.data;
  },
};