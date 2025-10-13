'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { X, Plus } from 'lucide-react';
import { PRIORITIES, PRIORITY_LABELS } from '@/constants/priorities';
import { TASK_STATUS, STATUS_LABELS } from '@/constants/status';

export const TaskForm = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  initialData = null,
  title = "Create Task"
}) => {
  const [labels, setLabels] = useState([]);
  const [newLabelName, setNewLabelName] = useState('');
  const [newLabelColor, setNewLabelColor] = useState('#3B82F6');

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm({
    defaultValues: {
      title: '',
      description: '',
      priority: PRIORITIES.MEDIUM,
      status: TASK_STATUS.INCOMPLETE,
      deadline: ''
    }
  });

  // Update form and labels when initialData changes
  useEffect(() => {
    if (initialData) {
      // Reset form with initial data
      reset({
        title: initialData.title || '',
        description: initialData.description || '',
        priority: initialData.priority || PRIORITIES.MEDIUM,
        status: initialData.status || TASK_STATUS.INCOMPLETE,
        deadline: initialData.deadline ? new Date(initialData.deadline).toISOString().split('T')[0] : ''
      });
      
      // Set labels
      setLabels(initialData.labels || []);
    } else {
      // Reset form for new task
      reset({
        title: '',
        description: '',
        priority: PRIORITIES.MEDIUM,
        status: TASK_STATUS.INCOMPLETE,
        deadline: ''
      });
      setLabels([]);
    }
  }, [initialData, reset]);

  const handleFormSubmit = (data) => {
    const taskData = {
      title: data.title,
      description: data.description,
      priority: data.priority,
      deadline: data.deadline ? new Date(data.deadline).toISOString() : null,
      labels: labels
    };
    onSubmit(taskData);
    handleClose();
  };

  const handleClose = () => {
    reset();
    setLabels([]);
    setNewLabelName('');
    setNewLabelColor('#3B82F6');
    onClose();
  };

  const addLabel = () => {
    if (newLabelName.trim() && !labels.some(l => l.name === newLabelName.trim())) {
      const newLabel = { name: newLabelName.trim(), color: newLabelColor };
      setLabels([...labels, newLabel]);
      setNewLabelName('');
    }
  };

  const removeLabel = (index) => {
    const newLabels = labels.filter((_, i) => i !== index);
    setLabels(newLabels);
  };

  const predefinedColors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', 
    '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'
  ];

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {initialData ? 'Update the task details below.' : 'Fill in the details to create a new task.'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          <div className="space-y-4">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                {...register('title', { required: 'Title is required' })}
                placeholder="Enter task title"
              />
              {errors.title && (
                <p className="text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                {...register('description')}
                placeholder="Enter task description"
              />
            </div>

            {/* Priority and Status */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select 
                  value={watch('priority')} 
                  onValueChange={(value) => setValue('priority', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(PRIORITIES).map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {PRIORITY_LABELS[priority]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select 
                  value={watch('status')} 
                  onValueChange={(value) => setValue('status', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(TASK_STATUS).map((status) => (
                      <SelectItem key={status} value={status}>
                        {STATUS_LABELS[status]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Deadline */}
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                {...register('deadline')}
              />
            </div>

            {/* Labels */}
            <div className="space-y-4">
              <Label>Labels</Label>
              
              {/* Existing Labels */}
              {labels.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {labels.map((label, index) => (
                    <Badge 
                      key={`${label.name}-${label.color}-${index}`}
                      variant="outline"
                      style={{ 
                        backgroundColor: label.color + '20',
                        borderColor: label.color,
                        color: label.color
                      }}
                      className="gap-1"
                    >
                      {label.name}
                      <button
                        type="button"
                        className="h-4 w-4 flex items-center justify-center cursor-pointer hover:text-red-600 hover:bg-red-50 rounded"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          removeLabel(index);
                        }}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}

              {/* Add New Label */}
              <div className="flex gap-2">
                <Input
                  placeholder="Label name"
                  value={newLabelName}
                  onChange={(e) => setNewLabelName(e.target.value)}
                  className="flex-1"
                />
                <div className="flex gap-1">
                  {predefinedColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded border-2 ${
                        newLabelColor === color ? 'border-gray-400' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setNewLabelColor(color)}
                    />
                  ))}
                </div>
                <Button type="button" onClick={addLabel} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? 'Update Task' : 'Create Task'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
