const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  claimer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  co2SavedKg: Number
});

module.exports = mongoose.model('Transaction', TransactionSchema);
