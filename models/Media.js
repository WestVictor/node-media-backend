const mongoose = require("mongoose");

const MediaSchema = new mongoose.Schema({
  title: String,
  filePath: String,
  type: String,
  price: Number,
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Media", MediaSchema);