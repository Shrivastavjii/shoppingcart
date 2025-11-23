import API_CLIENT from './api';

export const authService = {
  login: async (username, password) => {
    const response = await API_CLIENT.post('/users/login', { username, password });
    return response.data;
  },

  signup: async (username, email, password) => {
    const response = await API_CLIENT.post('/users', { username, email, password });
    return response.data;
  },

  getUser: async (id) => {
    const response = await API_CLIENT.get(`/users/${id}`);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};