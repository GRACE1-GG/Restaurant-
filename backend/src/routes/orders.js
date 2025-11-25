const express = require('express');
const router = express.Router();
const { Order, OrderItem, MenuItem } = require('../models');
const auth = require('../middleware/auth');

// Create order (waiter)
router.post('/', auth, async (req, res) => {
  const { table_number, items } = req.body; // items: [{menu_item_id, quantity}]
  const order = await Order.create({ table_number, waiter_id: req.user.id, status: 'pending' });
  let total = 0;
  for (const it of items) {
    const menu = await MenuItem.findByPk(it.menu_item_id);
    const price = menu ? menu.price : 0;
    total += parseFloat(price) * it.quantity;
    await OrderItem.create({ order_id: order.id, menu_item_id: it.menu_item_id, quantity: it.quantity, price });
  }
  order.total_amount = total.toFixed(2);
  await order.save();
  res.status(201).json(order);
});

// Get orders (role-aware)
router.get('/', auth, async (req, res) => {
  if (req.user.role === 'waiter') {
    const orders = await Order.findAll({ where: { waiter_id: req.user.id } });
    return res.json(orders);
  }
  const orders = await Order.findAll();
  res.json(orders);
});

// Update status
router.put('/:id/status', auth, async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ message: 'Not found' });
  const { status } = req.body;
  order.status = status;
  await order.save();
  res.json(order);
});

// Cancel
router.delete('/:id', auth, async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ message: 'Not found' });
  order.status = 'cancelled';
  await order.save();
  res.json({ message: 'Order cancelled' });
});

module.exports = router;
