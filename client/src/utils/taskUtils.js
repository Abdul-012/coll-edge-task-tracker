export const statusOptions = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' }
];

export const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

export const sortOptions = [
  { value: 'createdAt', label: 'Newest' },
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title', label: 'Title' },
  { value: 'status', label: 'Status' }
];

export const emptyTask = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: ''
};

export const toInputDate = (dateValue) => {
  if (!dateValue) {
    return '';
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toISOString().split('T')[0];
};

export const formatDate = (dateValue) => {
  if (!dateValue) {
    return 'No due date';
  }

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(dateValue));
};

export const getStats = (tasks) => {
  return tasks.reduce(
    (stats, task) => {
      stats.total += 1;
      stats[task.status] += 1;
      return stats;
    },
    { total: 0, todo: 0, 'in-progress': 0, done: 0 }
  );
};

export const validateTaskForm = (task) => {
  const errors = {};

  if (!task.title.trim()) {
    errors.title = 'Task title is required.';
  } else if (task.title.trim().length > 100) {
    errors.title = 'Task title cannot exceed 100 characters.';
  }

  if (task.description.trim().length > 1000) {
    errors.description = 'Description cannot exceed 1000 characters.';
  }

  if (!['todo', 'in-progress', 'done'].includes(task.status)) {
    errors.status = 'Select a valid status.';
  }

  if (!['low', 'medium', 'high'].includes(task.priority)) {
    errors.priority = 'Select a valid priority.';
  }

  if (task.dueDate && Number.isNaN(new Date(task.dueDate).getTime())) {
    errors.dueDate = 'Select a valid due date.';
  }

  return errors;
};
