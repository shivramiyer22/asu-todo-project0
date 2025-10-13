import { format, formatDistanceToNow, isAfter, isBefore } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd, yyyy');
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const isOverdue = (deadline) => {
  if (!deadline) return false;
  return isBefore(new Date(deadline), new Date());
};

export const isDueSoon = (deadline, hours = 24) => {
  if (!deadline) return false;
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const hoursUntilDeadline = (deadlineDate - now) / (1000 * 60 * 60);
  return hoursUntilDeadline > 0 && hoursUntilDeadline <= hours;
};

export const getDateInputValue = (date) => {
  if (!date) return '';
  return new Date(date).toISOString().split('T')[0];
};



