const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  condition: String,
  location: String,
  imageUrl: String,
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  claimedAt: Date,
  isClaimed: { type: Boolean, default: false },
  weightKgEstimate: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Item', ItemSchema);
