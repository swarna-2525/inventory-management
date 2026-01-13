const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  sku: String,
  quantity: Number,
  price: Number,
  threshold: { type: Number, default: 5 }
});

module.exports = mongoose.model("Product", productSchema);
