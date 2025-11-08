const mongoose = require('mongoose');

const fileItemSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String, required: true },
  mimeType: { type: String },
  size: { type: Number },
  description: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('FileItem', fileItemSchema);
