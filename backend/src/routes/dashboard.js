const express = require('express');
const router = express.Router();
const { Order } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Sales summary
router.get('/sales', auth, role(['admin','boss']), async (req, res) => {
  // Simple aggregate: total sales and count
  const orders = await Order.findAll({ where: { status: 'completed' } });
  const total = orders.reduce((s, o) => s + parseFloat(o.total_amount || 0), 0);
  res.json({ total_sales: total.toFixed(2), orders: orders.length });
});

// Reports placeholder
router.get('/reports', auth, role(['admin','boss']), async (req, res) => {
  // In a full implementation, apply date range and grouping
  res.json({ message: 'Reports endpoint - implement filters and aggregation' });
});

module.exports = router;
