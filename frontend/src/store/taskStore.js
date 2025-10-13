import { create } from 'zustand';
import { taskService } from '@/services/taskService';

export const useTaskStore = create((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  filter: { label: null, priority: null, status: null },
  
  fetchTasks: async (filters = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await taskService.getTasks(filters);
      set({ 
        tasks: response.tasks || response, 
        loading: false, 
        error: null 
      });
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || error.message, 
        loading: false 
      });
    }
  },
  
  addTask: async (taskData) => {
    try {
      const newTask = await taskService.createTask(taskData);
      set((state) => ({ 
        tasks: [...state.tasks, newTask] 
      }));
      return newTask;
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || error.message 
      });
      throw error;
    }
  },
  
  updateTask: async (id, taskData) => {
    try {
      const updatedTask = await taskService.updateTask(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((t) => t.id === id ? updatedTask : t)
      }));
      return updatedTask;
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || error.message 
      });
      throw error;
    }
  },
  
  deleteTask: async (id) => {
    try {
      await taskService.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id)
      }));
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || error.message 
      });
      throw error;
    }
  },
  
  addLabelToTask: async (taskId, label) => {
    try {
      const updatedTask = await taskService.addLabel(taskId, label);
      set((state) => ({
        tasks: state.tasks.map((t) => t.id === taskId ? updatedTask : t)
      }));
      return updatedTask;
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || error.message 
      });
      throw error;
    }
  },
  
  removeLabelFromTask: async (taskId, labelName) => {
    try {
      const updatedTask = await taskService.removeLabel(taskId, labelName);
      set((state) => ({
        tasks: state.tasks.map((t) => t.id === taskId ? updatedTask : t)
      }));
      return updatedTask;
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || error.message 
      });
      throw error;
    }
  },
  
  setFilter: (filter) => set({ filter }),
  
  clearFilter: () => set({ 
    filter: { label: null, priority: null, status: null } 
  }),
  
  clearError: () => set({ error: null }),
  
  getFilteredTasks: () => {
    const { tasks, filter } = get();
    return tasks.filter(task => {
      if (filter.label && !task.labels.some(l => l.name === filter.label)) {
        return false;
      }
      if (filter.priority && task.priority !== filter.priority) {
        return false;
      }
      if (filter.status && task.status !== filter.status) {
        return false;
      }
      return true;
    });
  }
}));



