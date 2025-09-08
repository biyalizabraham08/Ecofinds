const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Item = require('../models/Item');
const Transaction = require('../models/Transaction');

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try { const data = jwt.verify(token, process.env.JWT_SECRET || 'devsecret'); req.userId = data.id; next(); } catch (err) { return res.status(401).json({ msg: 'Invalid token' }); }
}

router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const donated = await Item.find({ donor: req.userId });
  const claimed = await Item.find({ claimedBy: req.userId });
  const transactions = await Transaction.find({ $or: [{ donor: req.userId }, { claimer: req.userId }] });
  const co2Saved = transactions.reduce((s, t) => s + (t.co2SavedKg || 0), 0);
  res.json({ user, donated, claimed, co2Saved });
});

module.exports = router;
