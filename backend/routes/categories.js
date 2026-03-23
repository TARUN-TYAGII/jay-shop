const express = require("express");
const db = require("../database");

const router = express.Router();

router.get("/", (req, res) => {
  const categories = db.prepare("SELECT * FROM categories ORDER BY name").all();
  res.json(categories);
});

router.get("/:slug/products", (req, res) => {
  const { slug } = req.params;
  const { search, sort } = req.query;

  const category = db
    .prepare("SELECT * FROM categories WHERE slug = ?")
    .get(slug);
  if (!category) {
    return res.status(404).json({ error: "Category not found" });
  }

  let query = "SELECT * FROM products WHERE category_id = ?";
  const params = [category.id];

  if (search) {
    query += " AND (name LIKE ? OR description LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  if (sort === "price_asc") {
    query += " ORDER BY COALESCE(discount_price, price) ASC";
  } else if (sort === "price_desc") {
    query += " ORDER BY COALESCE(discount_price, price) DESC";
  } else {
    query += " ORDER BY created_at DESC";
  }

  const products = db.prepare(query).all(...params);
  res.json({ category, products });
});

module.exports = router;
