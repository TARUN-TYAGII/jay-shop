const bcrypt = require("bcryptjs");
const db = require("./database");

console.log("Seeding database...");

db.prepare("DELETE FROM products").run();
db.prepare("DELETE FROM categories").run();
db.prepare("DELETE FROM admin").run();

const passwordHash = bcrypt.hashSync("admin123", 10);
db.prepare("INSERT INTO admin (username, password_hash) VALUES (?, ?)").run("admin", passwordHash);

const insertCategory = db.prepare("INSERT INTO categories (name, slug, image) VALUES (?, ?, ?)");

const categories = [
  { name: "Fiction", slug: "fiction", image: null },
  { name: "Non-Fiction", slug: "non-fiction", image: null },
  { name: "Children's Books", slug: "childrens-books", image: null },
  { name: "Academic", slug: "academic", image: null },
  { name: "Stationery", slug: "stationery", image: null },
  { name: "Art Supplies", slug: "art-supplies", image: null },
];

const categoryIds = {};
for (const cat of categories) {
  const result = insertCategory.run(cat.name, cat.slug, cat.image);
  categoryIds[cat.slug] = result.lastInsertRowid;
}

const insertProduct = db.prepare(
  `INSERT INTO products (name, slug, description, price, discount_price, image, category_id, in_stock)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
);

const products = [
  { name: "The Great Gatsby", slug: "the-great-gatsby", description: "A classic novel by F. Scott Fitzgerald about the American Dream set in the Jazz Age.", price: 350, discount_price: 299, image: null, category: "fiction", in_stock: 1 },
  { name: "To Kill a Mockingbird", slug: "to-kill-a-mockingbird", description: "Harper Lee's Pulitzer Prize-winning masterwork of honor and injustice in the American South.", price: 400, discount_price: null, image: null, category: "fiction", in_stock: 1 },
  { name: "1984", slug: "1984-george-orwell", description: "George Orwell's dystopian novel about totalitarianism and surveillance.", price: 320, discount_price: 280, image: null, category: "fiction", in_stock: 1 },
  { name: "Pride and Prejudice", slug: "pride-and-prejudice", description: "Jane Austen's beloved romantic novel about the Bennet family.", price: 280, discount_price: null, image: null, category: "fiction", in_stock: 1 },
  { name: "The Alchemist", slug: "the-alchemist", description: "Paulo Coelho's magical story of Santiago, a shepherd boy on a journey to find treasure.", price: 250, discount_price: 199, image: null, category: "fiction", in_stock: 1 },

  { name: "Sapiens", slug: "sapiens-brief-history", description: "Yuval Noah Harari's groundbreaking narrative of humanity's creation and evolution.", price: 550, discount_price: 499, image: null, category: "non-fiction", in_stock: 1 },
  { name: "Atomic Habits", slug: "atomic-habits", description: "James Clear's proven framework for improving every day through tiny changes in behavior.", price: 450, discount_price: 399, image: null, category: "non-fiction", in_stock: 1 },
  { name: "Thinking, Fast and Slow", slug: "thinking-fast-and-slow", description: "Daniel Kahneman's exploration of the two systems that drive the way we think.", price: 500, discount_price: null, image: null, category: "non-fiction", in_stock: 1 },

  { name: "Harry Potter and the Philosopher's Stone", slug: "harry-potter-philosophers-stone", description: "J.K. Rowling's magical tale of a young wizard discovering his destiny.", price: 380, discount_price: 320, image: null, category: "childrens-books", in_stock: 1 },
  { name: "Charlie and the Chocolate Factory", slug: "charlie-chocolate-factory", description: "Roald Dahl's beloved story of a poor boy who wins a tour of a magical chocolate factory.", price: 250, discount_price: null, image: null, category: "childrens-books", in_stock: 1 },
  { name: "The Cat in the Hat", slug: "cat-in-the-hat", description: "Dr. Seuss's classic tale of a mischievous cat who visits two bored children.", price: 200, discount_price: 170, image: null, category: "childrens-books", in_stock: 1 },

  { name: "NCERT Mathematics Class 10", slug: "ncert-math-class-10", description: "Official NCERT Mathematics textbook for Class 10 students.", price: 180, discount_price: null, image: null, category: "academic", in_stock: 1 },
  { name: "NCERT Science Class 10", slug: "ncert-science-class-10", description: "Official NCERT Science textbook for Class 10 students.", price: 180, discount_price: null, image: null, category: "academic", in_stock: 1 },
  { name: "R.S. Aggarwal Quantitative Aptitude", slug: "rs-aggarwal-quant", description: "Comprehensive book for competitive exam preparation with solved examples.", price: 420, discount_price: 380, image: null, category: "academic", in_stock: 1 },

  { name: "Classmate Notebook (Pack of 6)", slug: "classmate-notebook-pack-6", description: "Single-ruled 180-page notebooks, perfect for school and college students.", price: 300, discount_price: 260, image: null, category: "stationery", in_stock: 1 },
  { name: "Reynolds Pen Set (10 Pens)", slug: "reynolds-pen-set-10", description: "Smooth writing ballpoint pens in blue and black ink.", price: 120, discount_price: 99, image: null, category: "stationery", in_stock: 1 },
  { name: "Geometry Box Deluxe", slug: "geometry-box-deluxe", description: "Complete geometry set with compass, protractor, set squares, and divider.", price: 180, discount_price: null, image: null, category: "stationery", in_stock: 1 },
  { name: "Sticky Notes (5 Colors)", slug: "sticky-notes-5-colors", description: "Colorful sticky notes for bookmarking, reminders, and study organization.", price: 90, discount_price: 75, image: null, category: "stationery", in_stock: 1 },

  { name: "Camlin Watercolor Set (18 Shades)", slug: "camlin-watercolor-18", description: "Premium watercolor cakes in 18 vibrant shades with brush included.", price: 250, discount_price: 220, image: null, category: "art-supplies", in_stock: 1 },
  { name: "Faber-Castell Sketch Pencils (Set of 12)", slug: "faber-castell-sketch-12", description: "Professional grade sketching pencils ranging from 2H to 8B.", price: 350, discount_price: null, image: null, category: "art-supplies", in_stock: 1 },
];

for (const p of products) {
  insertProduct.run(
    p.name,
    p.slug,
    p.description,
    p.price,
    p.discount_price,
    p.image,
    categoryIds[p.category],
    p.in_stock
  );
}

console.log("Seeded successfully!");
console.log(`  - ${categories.length} categories`);
console.log(`  - ${products.length} products`);
console.log(`  - 1 admin user (username: admin, password: admin123)`);
