const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../database");
const { authenticateToken, JWT_SECRET } = require("../middleware/auth");

const router = express.Router();

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// ── Auth ──

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const admin = db.prepare("SELECT * FROM admin WHERE username = ?").get(username);
  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, {
    expiresIn: "24h",
  });

  res.json({ token, username: admin.username });
});

// ── Products CRUD ──

router.get("/products", authenticateToken, (req, res) => {
  const products = db
    .prepare(
      `SELECT p.*, c.name AS category_name
       FROM products p
       JOIN categories c ON p.category_id = c.id
       ORDER BY p.created_at DESC`
    )
    .all();
  res.json(products);
});

router.post("/products", authenticateToken, (req, res) => {
  const { name, description, price, discount_price, image, category_id, in_stock } = req.body;

  if (!name || !price || !category_id) {
    return res.status(400).json({ error: "Name, price, and category are required" });
  }

  const slug = slugify(name) + "-" + Date.now();

  const result = db
    .prepare(
      `INSERT INTO products (name, slug, description, price, discount_price, image, category_id, in_stock)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      name,
      slug,
      description || "",
      price,
      discount_price || null,
      image || null,
      category_id,
      in_stock !== undefined ? (in_stock ? 1 : 0) : 1
    );

  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(product);
});

router.put("/products/:id", authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, description, price, discount_price, image, category_id, in_stock } = req.body;

  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Product not found" });
  }

  db.prepare(
    `UPDATE products SET
      name = COALESCE(?, name),
      description = COALESCE(?, description),
      price = COALESCE(?, price),
      discount_price = ?,
      image = COALESCE(?, image),
      category_id = COALESCE(?, category_id),
      in_stock = COALESCE(?, in_stock)
    WHERE id = ?`
  ).run(
    name || null,
    description !== undefined ? description : null,
    price || null,
    discount_price !== undefined ? discount_price : existing.discount_price,
    image || null,
    category_id || null,
    in_stock !== undefined ? (in_stock ? 1 : 0) : null,
    id
  );

  const updated = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  res.json(updated);
});

router.delete("/products/:id", authenticateToken, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Product not found" });
  }

  db.prepare("DELETE FROM products WHERE id = ?").run(id);
  res.json({ message: "Product deleted successfully" });
});

// ── Categories CRUD ──

router.get("/categories", authenticateToken, (req, res) => {
  const categories = db.prepare("SELECT * FROM categories ORDER BY name").all();
  res.json(categories);
});

router.post("/categories", authenticateToken, (req, res) => {
  const { name, image } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Category name is required" });
  }

  const slug = slugify(name);

  try {
    const result = db
      .prepare("INSERT INTO categories (name, slug, image) VALUES (?, ?, ?)")
      .run(name, slug, image || null);
    const category = db.prepare("SELECT * FROM categories WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json(category);
  } catch (err) {
    if (err.message.includes("UNIQUE")) {
      return res.status(409).json({ error: "Category already exists" });
    }
    throw err;
  }
});

router.put("/categories/:id", authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, image } = req.body;

  const existing = db.prepare("SELECT * FROM categories WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Category not found" });
  }

  const slug = name ? slugify(name) : existing.slug;

  db.prepare("UPDATE categories SET name = COALESCE(?, name), slug = ?, image = COALESCE(?, image) WHERE id = ?")
    .run(name || null, slug, image || null, id);

  const updated = db.prepare("SELECT * FROM categories WHERE id = ?").get(id);
  res.json(updated);
});

router.delete("/categories/:id", authenticateToken, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare("SELECT * FROM categories WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Category not found" });
  }

  const productCount = db.prepare("SELECT COUNT(*) as count FROM products WHERE category_id = ?").get(id).count;
  if (productCount > 0) {
    return res.status(400).json({
      error: `Cannot delete category with ${productCount} product(s). Delete or reassign products first.`,
    });
  }

  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
  res.json({ message: "Category deleted successfully" });
});

module.exports = router;
