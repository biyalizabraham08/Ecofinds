const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, sparse: true },
  passwordHash: String,
  googleId: { type: String, unique: true, sparse: true },
  points: { type: Number, default: 0 },
  badges: [String]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
