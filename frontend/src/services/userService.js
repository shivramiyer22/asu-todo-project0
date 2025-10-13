import api from './api';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

export const userService = {
  async getUserProfile() {
    const response = await api.get(API_ENDPOINTS.AUTH.ME);
    return response.data;
  },

  async updateUserProfile(data) {
    const response = await api.put(API_ENDPOINTS.AUTH.ME, data);
    return response.data;
  }
};



