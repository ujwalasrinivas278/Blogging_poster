const express = require('express');
const auth = require('../middleware/auth');
const FileItem = require('../models/FileItem');
const router = express.Router();

// Create metadata (no actual file upload for now)
router.post('/', auth, async (req, res) => {
  try {
    const item = await FileItem.create({ ...req.body, owner: req.user._id });
    res.status(201).json(item);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.get('/', auth, async (req, res) => {
  const items = await FileItem.find({ owner: req.user._id }).sort('-updatedAt');
  res.json(items);
});

router.put('/:id', auth, async (req, res) => {
  try {
    const item = await FileItem.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  const item = await FileItem.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
});

module.exports = router;
