const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

router.post('/register', [
  body('username').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { username, email, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    console.log('Register attempt:', { username, email, role });
    const user = await User.create({ username, email, password: hashed, role });
    res.json({ id: user.id, username: user.username, email: user.email });
  } catch (err) {
    // Log full error for debugging (will be visible in server terminal)
    console.error('Register error:', err && err.stack ? err.stack : err);
    // Additional diagnostics for Sequelize errors
    try {
      console.error('Error name:', err && err.name);
      console.error('Error message:', err && err.message);
      console.error('Error original:', err && err.original);
      console.error('Error parent:', err && err.parent);
      console.error('Error sql:', err && err.sql);
    } catch (logErr) {
      console.error('Failed to log additional error details', logErr);
    }
    // Handle common Sequelize errors with clearer status codes/messages
    if (err && err.name === 'SequelizeUniqueConstraintError') {
      const field = err.errors && err.errors[0] && err.errors[0].path;
      return res.status(400).json({ message: `${field || 'Field'} already in use`, details: err.errors });
    }
    if (err && err.name === 'SequelizeDatabaseError') {
      return res.status(500).json({ message: 'Database error', details: err.message });
    }
    res.status(500).json({ message: err && err.message ? err.message : 'Server error' });
  }
});

router.post('/login', [
  body('email').isEmail(),
  body('password').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRE || '7d' });
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/logout', (req, res) => {
  // For stateless JWT, client deletes token. Optionally implement blacklist.
  res.json({ message: 'Logged out (client should discard token)' });
});

module.exports = router;
