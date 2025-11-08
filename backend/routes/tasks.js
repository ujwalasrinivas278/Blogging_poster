const express = require('express');
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const router = express.Router();

// Create
router.post('/', auth, async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, owner: req.user._id });
    res.status(201).json(task);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

// List (owner scoped)
router.get('/', auth, async (req, res) => {
  const tasks = await Task.find({ owner: req.user._id }).sort('-updatedAt');
  res.json(tasks);
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Not found' });
    res.json(task);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!task) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
});

module.exports = router;
