const db = require('../config/db');

// GET /api/tasks?status=&category_id=&search=
exports.getTasks = (req, res) => {
  const { status, category_id, search } = req.query;
  let query = 'SELECT * FROM tasks WHERE user_id = ?';
  const params = [req.user.id];

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (category_id) {
    query += ' AND category_id = ?';
    params.push(category_id);
  }
  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  query += ' ORDER BY due_date IS NULL, due_date ASC, created_at DESC';

  const tasks = db.prepare(query).all(...params);
  res.json({ tasks });
};

exports.getTask = (req, res) => {
  const task = db
    .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
    .get(req.params.id, req.user.id);
  if (!task) return res.status(404).json({ error: 'Task not found.' });
  res.json({ task });
};

exports.createTask = (req, res) => {
  const { title, description, status, priority, due_date, category_id } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  const info = db
    .prepare(
      `INSERT INTO tasks (user_id, category_id, title, description, status, priority, due_date)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      req.user.id,
      category_id || null,
      title.trim(),
      description || '',
      status || 'todo',
      priority || 'medium',
      due_date || null
    );

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ task });
};

exports.updateTask = (req, res) => {
  const existing = db
    .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
    .get(req.params.id, req.user.id);
  if (!existing) return res.status(404).json({ error: 'Task not found.' });

  const {
    title = existing.title,
    description = existing.description,
    status = existing.status,
    priority = existing.priority,
    due_date = existing.due_date,
    category_id = existing.category_id,
  } = req.body;

  db.prepare(
    `UPDATE tasks SET title = ?, description = ?, status = ?, priority = ?, due_date = ?,
     category_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?`
  ).run(title, description, status, priority, due_date, category_id, req.params.id, req.user.id);

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
  res.json({ task });
};

exports.deleteTask = (req, res) => {
  const result = db
    .prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.user.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Task not found.' });
  res.json({ message: 'Task deleted successfully.' });
};
