const express = require('express');
const router = express.Router();
const { MenuItem } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// List
router.get('/', async (req, res) => {
  const items = await MenuItem.findAll();
  res.json(items);
});

// Create (admin)
router.post('/', auth, role(['admin','boss']), async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.status(201).json(item);
});

// Update
router.put('/:id', auth, role(['admin','boss']), async (req, res) => {
  const item = await MenuItem.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  await item.update(req.body);
  res.json(item);
});

// Delete
router.delete('/:id', auth, role(['admin','boss']), async (req, res) => {
  const item = await MenuItem.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  await item.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
