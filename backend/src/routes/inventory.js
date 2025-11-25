const express = require('express');
const router = express.Router();
const { Inventory } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// List
router.get('/', auth, role(['admin','boss']), async (req, res) => {
  const items = await Inventory.findAll();
  res.json(items);
});

// Create
router.post('/', auth, role(['admin','boss']), async (req, res) => {
  const item = await Inventory.create(req.body);
  res.status(201).json(item);
});

// Update
router.put('/:id', auth, role(['admin','boss']), async (req, res) => {
  const item = await Inventory.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  await item.update(req.body);
  res.json(item);
});

// Delete
router.delete('/:id', auth, role(['admin','boss']), async (req, res) => {
  const item = await Inventory.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  await item.destroy();
  res.json({ message: 'Deleted' });
});

// Low stock alerts
router.get('/low-stock', auth, role(['admin','boss']), async (req, res) => {
  const items = await Inventory.findAll();
  const low = items.filter(i => parseFloat(i.quantity) <= parseFloat(i.min_stock_level || 0));
  res.json(low);
});

module.exports = router;
