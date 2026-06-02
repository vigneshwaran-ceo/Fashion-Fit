import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fashionfit_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const loginAdmin = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// Products
export const getProducts = (params) => api.get('/products', { params });
export const getFeaturedProducts = () => api.get('/products/featured');
export const getTrendingProducts = () => api.get('/products/trending');
export const getProduct = (slug) => api.get(`/products/${slug}`);
export const createProduct = (data) => api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateProduct = (id, data) => api.put(`/products/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const addReview = (id, data) => api.post(`/products/${id}/review`, data);

// Collections
export const getCollections = (params) => api.get('/collections', { params });
export const getCollection = (slug) => api.get(`/collections/${slug}`);
export const createCollection = (data) => api.post('/collections', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateCollection = (id, data) => api.put(`/collections/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteCollection = (id) => api.delete(`/collections/${id}`);

// Offers
export const getOffers = (params) => api.get('/offers', { params });
export const getActiveOffers = () => api.get('/offers/active');
export const createOffer = (data) => api.post('/offers', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateOffer = (id, data) => api.put(`/offers/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteOffer = (id) => api.delete(`/offers/${id}`);

// Orders
export const createOrder = (data) => api.post('/orders', data);
export const getOrders = (params) => api.get('/orders', { params });
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status });

// Contact
export const createContact = (data) => api.post('/contact', data);
export const getContacts = (params) => api.get('/contact', { params });
export const markContactAsRead = (id) => api.put(`/contact/${id}/read`);

// Dashboard
export const getDashboardStats = () => api.get('/dashboard/stats');

// Newsletter
export const subscribeNewsletter = (email) => api.post('/newsletter/subscribe', { email });

export default api;
