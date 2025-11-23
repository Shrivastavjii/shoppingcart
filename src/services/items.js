import API_CLIENT from './api';

export const itemService = {
  getItems: async () => {
    const response = await API_CLIENT.get('/items');
    return response.data;
  },

  getItem: async (id) => {
    const response = await API_CLIENT.get(`/items/${id}`);
    return response.data;
  },

  createItem: async (itemData) => {
    const response = await API_CLIENT.post('/items', itemData);
    return response.data;
  },

  updateItem: async (id, itemData) => {
    const response = await API_CLIENT.put(`/items/${id}`, itemData);
    return response.data;
  },
};