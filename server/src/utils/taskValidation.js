export const TASK_STATUSES = ['todo', 'in-progress', 'done'];
export const TASK_PRIORITIES = ['low', 'medium', 'high'];

const editableFields = ['title', 'description', 'status', 'priority', 'dueDate'];

const isString = (value) => typeof value === 'string';

export const normalizeAndValidateTask = (payload, mode = 'create') => {
  const errors = {};
  const value = {};

  for (const field of editableFields) {
    if (Object.prototype.hasOwnProperty.call(payload, field)) {
      value[field] = payload[field];
    }
  }

  if (mode === 'update' && Object.keys(value).length === 0) {
    errors.task = 'At least one task field is required.';
  }

  if (mode === 'create' || Object.prototype.hasOwnProperty.call(value, 'title')) {
    if (!isString(value.title) || value.title.trim().length === 0) {
      errors.title = 'Title is required.';
    } else if (value.title.trim().length > 100) {
      errors.title = 'Title cannot exceed 100 characters.';
    } else {
      value.title = value.title.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(value, 'description')) {
    if (value.description === null || value.description === undefined) {
      value.description = '';
    }

    if (!isString(value.description)) {
      errors.description = 'Description must be text.';
    } else if (value.description.trim().length > 1000) {
      errors.description = 'Description cannot exceed 1000 characters.';
    } else {
      value.description = value.description.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(value, 'status')) {
    if (!TASK_STATUSES.includes(value.status)) {
      errors.status = 'Status must be todo, in-progress, or done.';
    }
  }

  if (Object.prototype.hasOwnProperty.call(value, 'priority')) {
    if (!TASK_PRIORITIES.includes(value.priority)) {
      errors.priority = 'Priority must be low, medium, or high.';
    }
  }

  if (Object.prototype.hasOwnProperty.call(value, 'dueDate')) {
    if (value.dueDate === '' || value.dueDate === null) {
      value.dueDate = null;
    } else {
      const parsedDate = new Date(value.dueDate);

      if (Number.isNaN(parsedDate.getTime())) {
        errors.dueDate = 'Due date must be a valid date.';
      } else {
        value.dueDate = parsedDate;
      }
    }
  }

  return {
    value,
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

export const sendValidationError = (res, errors) => {
  return res.status(400).json({
    message: 'Validation failed',
    errors
  });
};
