const express = require('express');
const router = express.Router();
const { Order, sequelize } = require('../models');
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

// Dev/debug: list database tables (admin/boss only)
router.get('/db/tables', auth, role(['admin','boss']), async (req, res) => {
  try {
    const qi = sequelize.getQueryInterface();
    const tables = await qi.showAllTables();
    // normalize results to an array of names
    const normalized = Array.isArray(tables)
      ? tables.map((t) => (typeof t === 'object' && t.tableName ? t.tableName : t))
      : tables;
    res.json({ tables: normalized });
  } catch (err) {
    console.error('DB tables list error', err);
    res.status(500).json({ message: 'Could not list tables', details: err && err.message });
  }
});

module.exports = router;
