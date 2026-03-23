const express = require("express");
const db = require("../database");

const router = express.Router();

router.get("/", (req, res) => {
  const { search, sort, category } = req.query;

  let query = `
    SELECT p.*, c.name AS category_name, c.slug AS category_slug
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (search) {
    query += " AND (p.name LIKE ? OR p.description LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    query += " AND c.slug = ?";
    params.push(category);
  }

  if (sort === "price_asc") {
    query += " ORDER BY COALESCE(p.discount_price, p.price) ASC";
  } else if (sort === "price_desc") {
    query += " ORDER BY COALESCE(p.discount_price, p.price) DESC";
  } else {
    query += " ORDER BY p.created_at DESC";
  }

  const products = db.prepare(query).all(...params);
  res.json(products);
});

router.get("/:slug", (req, res) => {
  const { slug } = req.params;
  const product = db
    .prepare(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p
       JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ?`
    )
    .get(slug);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

module.exports = router;
