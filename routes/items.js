const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const jwt = require('jsonwebtoken');
const Item = require('../models/Item');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, 'uploads/'); },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// simple auth middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
    req.userId = data.id; next();
  } catch (err) { return res.status(401).json({ msg: 'Invalid token' }); }
}

// create item
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, description, category, condition, location, weightKgEstimate } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const item = await Item.create({ title, description, category, condition, location, imageUrl, donor: req.userId, weightKgEstimate: Number(weightKgEstimate) || 1 });
    // reward donor points
    await User.findByIdAndUpdate(req.userId, { $inc: { points: 10 } });
    res.json(item);
  } catch (err) { res.status(500).json({ err: err.message }); }
});

// fetch items with filters
router.get('/', async (req, res) => {
  const { q, category, page = 1, limit = 12 } = req.query;
  const filter = { isClaimed: false };
  if (category) filter.category = category;
  if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { description: new RegExp(q, 'i') }];
  const items = await Item.find(filter).sort({ createdAt: -1 }).skip((page-1)*limit).limit(Number(limit)).populate('donor', 'name');
  res.json(items);
});

// claim item
router.post('/:id/claim', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item || item.isClaimed) return res.status(400).json({ msg: 'Already claimed or not found' });
    item.isClaimed = true;
    item.claimedBy = req.userId;
    item.claimedAt = new Date();
    await item.save();

    // create transaction
    const co2PerKg = 2.5; // arbitrary estimate kgCO2 saved per kg reuse (example)
    const co2Saved = (item.weightKgEstimate || 1) * co2PerKg;
    await Transaction.create({ item: item._id, donor: item.donor, claimer: req.userId, co2SavedKg: co2Saved });

    // reward claimer points
    await User.findByIdAndUpdate(req.userId, { $inc: { points: 5 } });

    res.json({ item, co2Saved });
  } catch (err) { res.status(500).json({ err: err.message }); }
});

module.exports = router;
