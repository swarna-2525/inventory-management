const express = require("express");
const Product = require("../models/Product");
const { createObjectCsvWriter } = require("csv-writer");

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// READ
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// LOW STOCK
router.get("/low-stock", async (req, res) => {
  const products = await Product.find({
    $expr: { $lt: ["$quantity", "$threshold"] }
  });
  res.json(products);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// CSV EXPORT
router.get("/report/csv", async (req, res) => {
  const products = await Product.find();

  const csvWriter = createObjectCsvWriter({
    path: "inventory-report.csv",
    header: [
      { id: "name", title: "Name" },
      { id: "sku", title: "SKU" },
      { id: "quantity", title: "Quantity" },
      { id: "price", title: "Price" }
    ]
  });

  await csvWriter.writeRecords(products);
  res.download("inventory-report.csv");
});

module.exports = router;
