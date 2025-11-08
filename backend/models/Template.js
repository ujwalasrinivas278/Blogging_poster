const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  content: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Template', templateSchema);
