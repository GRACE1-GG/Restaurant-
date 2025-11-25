const express = require('express');
const router = express.Router();
const { Receipt, Order } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Generate receipt for an order
router.post('/generate', auth, role(['waiter','admin','boss']), async (req, res) => {
  const { order_id, payment_method } = req.body;
  const order = await Order.findByPk(order_id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const receipt = await Receipt.create({ order_id, receipt_number: `R-${Date.now()}`, payment_method });
  res.status(201).json(receipt);
});

// View
router.get('/:id', auth, role(['admin','boss','waiter']), async (req, res) => {
  const receipt = await Receipt.findByPk(req.params.id);
  if (!receipt) return res.status(404).json({ message: 'Not found' });
  res.json(receipt);
});

// Download placeholder (would stream PDF in real app)
router.get('/:id/download', auth, role(['admin','boss','waiter']), async (req, res) => {
  const receipt = await Receipt.findByPk(req.params.id);
  if (!receipt) return res.status(404).json({ message: 'Not found' });
  res.setHeader('Content-Type', 'application/pdf');
  res.send(Buffer.from(`Receipt ${receipt.receipt_number} - placeholder`));
});

module.exports = router;
