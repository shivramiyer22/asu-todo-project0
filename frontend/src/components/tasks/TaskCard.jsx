'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, Clock, Edit, Trash2 } from 'lucide-react';
import { formatDate, formatRelativeTime, isOverdue } from '@/utils/dateFormatter';
import { PRIORITY_COLORS, STATUS_COLORS } from '@/constants/priorities';
import { STATUS_COLORS as STATUS_COLOR_MAP } from '@/constants/status';

export const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const handleToggleComplete = () => {
    onToggleComplete(task.id, task.status === 'complete' ? 'incomplete' : 'complete');
  };

  const handleEdit = () => {
    onEdit(task);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <Card className={`w-full transition-all hover:shadow-md ${
      task.status === 'complete' ? 'opacity-75' : ''
    }`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={task.status === 'complete'}
              onCheckedChange={handleToggleComplete}
              className="mt-1"
            />
            <div>
              <h3 className={`text-lg font-semibold ${
                task.status === 'complete' ? 'line-through text-gray-500' : ''
              }`}>
                {task.title}
              </h3>
              {task.description && (
                <p className="text-sm text-gray-600 mt-1">
                  {task.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={handleEdit}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Priority and Status */}
          <div className="flex gap-2">
            <Badge 
              variant="secondary" 
              className={PRIORITY_COLORS[task.priority]}
            >
              {task.priority}
            </Badge>
            <Badge 
              variant="secondary" 
              className={STATUS_COLOR_MAP[task.status]}
            >
              {task.status}
            </Badge>
          </div>

          {/* Labels */}
          {task.labels && task.labels.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {task.labels.map((label, index) => (
                <Badge 
                  key={index}
                  variant="outline"
                  style={{ 
                    backgroundColor: label.color + '20',
                    borderColor: label.color,
                    color: label.color
                  }}
                >
                  {label.name}
                </Badge>
              ))}
            </div>
          )}

          {/* Deadline */}
          {task.deadline && (
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span className={isOverdue(task.deadline) && task.status !== 'complete' 
                ? 'text-red-600 font-medium' 
                : 'text-gray-600'
              }>
                {formatDate(task.deadline)}
              </span>
              <span className="text-gray-400">
                ({formatRelativeTime(task.deadline)})
              </span>
            </div>
          )}

          {/* Created/Updated info */}
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Clock className="h-3 w-3" />
            <span>Created {formatRelativeTime(task.created_at)}</span>
            {task.updated_at !== task.created_at && (
              <span>• Updated {formatRelativeTime(task.updated_at)}</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
