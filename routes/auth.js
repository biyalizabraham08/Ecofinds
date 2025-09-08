const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/User');

// Email signup
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Email + password required' });
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: 'Email exists' });
    const pwHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash: pwHash, points: 0 });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '30d' });
    res.json({ token, user });
  } catch (err) { res.status(500).json({ err: err.message }); }
});

// Email login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
  const match = await bcrypt.compare(password, user.passwordHash || '');
  if (!match) return res.status(400).json({ msg: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '30d' });
  res.json({ token, user });
});

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), (req, res) => {
  // Generate JWT and redirect to frontend with token
  const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '30d' });
  const redirect = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/?token=${token}`;
  res.redirect(redirect);
});

module.exports = router;
