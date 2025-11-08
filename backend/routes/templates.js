const express = require('express');
const auth = require('../middleware/auth');
const Template = require('../models/Template');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const tpl = await Template.create({ ...req.body, owner: req.user._id });
    res.status(201).json(tpl);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.get('/', auth, async (req, res) => {
  const templates = await Template.find({ owner: req.user._id }).sort('-updatedAt');
  res.json(templates);
});

router.put('/:id', auth, async (req, res) => {
  try {
    const tpl = await Template.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true }
    );
    if (!tpl) return res.status(404).json({ message: 'Not found' });
    res.json(tpl);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  const tpl = await Template.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!tpl) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
});

module.exports = router;
