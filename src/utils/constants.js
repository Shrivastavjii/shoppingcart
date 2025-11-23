export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/users/login',
  SIGNUP: '/users',
  GET_USER: '/users/:id',
  
  // Items
  GET_ITEMS: '/items',
  GET_ITEM: '/items/:id',
  CREATE_ITEM: '/items',
  
  // Cart
  ADD_TO_CART: '/carts',
  GET_CART: '/carts',
  REMOVE_FROM_CART: '/carts',
  CLEAR_CART: '/carts/clear',
  
  // Orders
  CREATE_ORDER: '/orders',
  GET_ORDERS: '/orders',
  GET_ORDER: '/orders/:id',
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};