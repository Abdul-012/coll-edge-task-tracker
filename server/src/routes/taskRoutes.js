import express from 'express';
import mongoose from 'mongoose';
import { Task } from '../models/Task.js';
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  normalizeAndValidateTask,
  sendValidationError
} from '../utils/taskValidation.js';

const router = express.Router();

const sortableFields = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'title', 'status'];
const priorityRank = { high: 1, medium: 2, low: 3 };

const getSort = (sortBy = 'createdAt', sortOrder = 'desc') => {
  const field = sortableFields.includes(sortBy) ? sortBy : 'createdAt';
  const order = sortOrder === 'asc' ? 1 : -1;
  return { [field]: order };
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildTaskQuery = (queryParams) => {
  const query = {};

  if (TASK_STATUSES.includes(queryParams.status)) {
    query.status = queryParams.status;
  }

  if (TASK_PRIORITIES.includes(queryParams.priority)) {
    query.priority = queryParams.priority;
  }

  if (queryParams.search) {
    const search = queryParams.search.trim();

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), 'i');
      query.$or = [{ title: searchRegex }, { description: searchRegex }];
    }
  }

  return query;
};

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

router.get('/', async (req, res, next) => {
  try {
    const query = buildTaskQuery(req.query);
    const sort = getSort(req.query.sortBy, req.query.sortOrder);
    let tasks = await Task.find(query).sort(sort);

    if (req.query.sortBy === 'priority') {
      tasks = tasks.sort((a, b) => {
        const direction = req.query.sortOrder === 'desc' ? -1 : 1;
        return (priorityRank[a.priority] - priorityRank[b.priority]) * direction;
      });
    }

    res.json({
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task id.' });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    return res.json(task);
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const validation = normalizeAndValidateTask(req.body, 'create');

    if (!validation.isValid) {
      return sendValidationError(res, validation.errors);
    }

    const task = await Task.create(validation.value);
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task id.' });
    }

    const validation = normalizeAndValidateTask(req.body, 'update');

    if (!validation.isValid) {
      return sendValidationError(res, validation.errors);
    }

    const task = await Task.findByIdAndUpdate(req.params.id, validation.value, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    return res.json(task);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task id.' });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    return res.json({
      message: 'Task deleted successfully.',
      id: task._id
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
