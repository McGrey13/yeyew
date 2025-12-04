const express = require('express');
const router = express.Router();
const passport = require('passport');
const Task = require('../models/Task');

// All routes require authentication
router.use(passport.authenticate('jwt', { session: false }));

// Helper function to emit task updates
const emitTaskUpdate = (req, event, task) => {
  try {
    const io = req.app.get('io');
    if (io && req.user && req.user._id) {
      const userId = req.user._id.toString();
      // Emit to the user's room
      io.to(`user-${userId}`).emit(event, task);
      // Also emit to all clients for real-time updates across devices
      io.emit('task-updated', { event, task, userId });
    }
  } catch (error) {
    console.error('Error emitting task update:', error);
    // Don't throw error, just log it so the request can complete
  }
};

// Get all tasks for the authenticated user
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Server error fetching tasks' });
  }
});

// Get a single task by ID
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Server error fetching task' });
  }
});

// Create a new task
router.post('/', async (req, res) => {
  try {
    const { title, description, category, priority, status, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const task = new Task({
      title,
      description,
      category: category || 'Other',
      priority: priority || 'Medium',
      status: status || 'Pending',
      dueDate,
      user: req.user._id
    });

    await task.save();
    
    // Emit real-time update
    emitTaskUpdate(req, 'task-created', task);
    
    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Server error creating task' });
  }
});

// Update a task
router.put('/:id', async (req, res) => {
  try {
    const { title, description, category, priority, status, dueDate } = req.body;

    const task = await Task.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Update fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (category !== undefined) task.category = category;
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;

    task.updatedAt = Date.now();
    await task.save();

    // Emit real-time update
    emitTaskUpdate(req, 'task-updated', task);

    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Server error updating task' });
  }
});

// Delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await Task.deleteOne({ _id: req.params.id });
    
    // Emit real-time update
    emitTaskUpdate(req, 'task-deleted', { _id: req.params.id });
    
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Server error deleting task' });
  }
});

module.exports = router;

