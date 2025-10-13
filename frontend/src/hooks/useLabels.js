import { useTasks } from './useTasks';

export const useLabels = () => {
  const { tasks, addLabelToTask, removeLabelFromTask } = useTasks();

  // Extract all unique labels from tasks
  const getAllLabels = () => {
    const labelMap = new Map();
    tasks.forEach(task => {
      task.labels.forEach(label => {
        if (!labelMap.has(label.name)) {
          labelMap.set(label.name, label);
        }
      });
    });
    return Array.from(labelMap.values());
  };

  // Get tasks by label
  const getTasksByLabel = (labelName) => {
    return tasks.filter(task => 
      task.labels.some(label => label.name === labelName)
    );
  };

  // Add label to task
  const addLabel = async (taskId, label) => {
    return await addLabelToTask(taskId, label);
  };

  // Remove label from task
  const removeLabel = async (taskId, labelName) => {
    return await removeLabelFromTask(taskId, labelName);
  };

  return {
    labels: getAllLabels(),
    getTasksByLabel,
    addLabel,
    removeLabel
  };
};



