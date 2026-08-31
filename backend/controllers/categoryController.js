const db = require('../config/db');

exports.getCategories = (req, res) => {
  const categories = db
    .prepare('SELECT * FROM categories WHERE user_id = ? ORDER BY created_at ASC')
    .all(req.user.id);
  res.json({ categories });
};

exports.createCategory = (req, res) => {
  const { name, color } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Category name is required.' });
  }
  const info = db
    .prepare('INSERT INTO categories (user_id, name, color) VALUES (?, ?, ?)')
    .run(req.user.id, name.trim(), color || '#6366f1');
  const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ category });
};

exports.deleteCategory = (req, res) => {
  const result = db
    .prepare('DELETE FROM categories WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.user.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Category not found.' });
  res.json({ message: 'Category deleted successfully.' });
};
