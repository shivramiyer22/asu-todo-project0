import { useTaskStore } from '@/store/taskStore';

export const useTasks = () => {
  const {
    tasks,
    loading,
    error,
    filter,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    addLabelToTask,
    removeLabelFromTask,
    setFilter,
    clearFilter,
    clearError,
    getFilteredTasks
  } = useTaskStore();

  return {
    tasks,
    loading,
    error,
    filter,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    addLabelToTask,
    removeLabelFromTask,
    setFilter,
    clearFilter,
    clearError,
    filteredTasks: getFilteredTasks()
  };
};



