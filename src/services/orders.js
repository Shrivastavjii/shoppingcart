import API_CLIENT from './api';

export const orderService = {
  createOrder: async () => {
    const response = await API_CLIENT.post('/orders');
    return response.data;
  },

  getOrders: async () => {
    const response = await API_CLIENT.get('/orders');
    return response.data;
  },

  getOrder: async (id) => {
    const response = await API_CLIENT.get(`/orders/${id}`);
    return response.data;
  },

  updateOrderStatus: async (id, status) => {
    const response = await API_CLIENT.put(`/orders/${id}/status`, { status });
    return response.data;
  },
};