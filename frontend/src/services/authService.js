import api from './api';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

export const authService = {
  async signup(email, password, fullName) {
    const response = await api.post(API_ENDPOINTS.AUTH.SIGNUP, {
      email,
      password,
      full_name: fullName
    });
    return response.data;
  },

  async login(email, password) {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password
    });
    return response.data;
  },

  async logout() {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    return response.data;
  },

  async getCurrentUser() {
    const response = await api.get(API_ENDPOINTS.AUTH.ME);
    return response.data;
  },

  async updateProfile(data) {
    const response = await api.put(API_ENDPOINTS.AUTH.ME, data);
    return response.data;
  }
};



