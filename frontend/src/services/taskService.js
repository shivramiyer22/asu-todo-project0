import api from './api';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

export const taskService = {
  async getTasks(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.label) params.append('label', filters.label);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.status) params.append('status', filters.status);
    
    const response = await api.get(`${API_ENDPOINTS.TASKS.BASE}?${params.toString()}`);
    return response.data;
  },

  async getTask(id) {
    const response = await api.get(API_ENDPOINTS.TASKS.DETAIL(id));
    return response.data;
  },

  async createTask(taskData) {
    const response = await api.post(API_ENDPOINTS.TASKS.BASE, taskData);
    return response.data;
  },

  async updateTask(id, taskData) {
    const response = await api.put(API_ENDPOINTS.TASKS.DETAIL(id), taskData);
    return response.data;
  },

  async deleteTask(id) {
    const response = await api.delete(API_ENDPOINTS.TASKS.DETAIL(id));
    return response.data;
  },

  async addLabel(taskId, label) {
    const response = await api.post(API_ENDPOINTS.TASKS.LABELS(taskId), label);
    return response.data;
  },

  async removeLabel(taskId, labelName) {
    const response = await api.delete(`${API_ENDPOINTS.TASKS.LABELS(taskId)}/${labelName}`);
    return response.data;
  }
};



