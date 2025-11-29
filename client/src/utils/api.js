import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const googleLogin = (credential) => api.post('/auth/google', { credential });
export const adminLogin = (email, password) => api.post('/auth/login/admin', { email, password });
export const ownerLogin = (email, password) => api.post('/auth/login/owner', { email, password });
export const registerOwner = (data) => api.post('/auth/register/owner', data);

// Canteen APIs
export const getCanteens = () => api.get('/canteens');
export const getCanteen = (id) => api.get(`/canteens/${id}`);
export const createCanteen = (data) => api.post('/canteens', data);
export const updateCanteen = (id, data) => api.put(`/canteens/${id}`, data);
export const deleteCanteen = (id) => api.delete(`/canteens/${id}`);

// Food APIs
export const getFoodByCanteen = (canteenId) => api.get(`/food/canteen/${canteenId}`);
export const getOwnerFoodItems = () => api.get('/food/owner/items');
export const createFoodItem = (data) => api.post('/food', data);
export const updateFoodItem = (id, data) => api.put(`/food/${id}`, data);
export const deleteFoodItem = (id) => api.delete(`/food/${id}`);

// Order APIs
export const createOrder = (data) => api.post('/orders', data);
export const getMyOrders = () => api.get('/orders/my-orders');
export const getCanteenOrders = (status) => api.get('/orders/canteen-orders', { params: { status } });
export const updateOrderStatus = (id, status) => api.patch(`/orders/${id}/status`, { status });
export const verifyPayment = (id) => api.patch(`/orders/${id}/verify-payment`);
export const rejectPayment = (id) => api.patch(`/orders/${id}/reject-payment`);

// Upload APIs - QR Code upload removed (now using UPI ID directly)

export default api;