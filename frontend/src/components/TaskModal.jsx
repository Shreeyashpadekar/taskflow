import { useState, useEffect } from 'react';

const emptyTask = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  due_date: '',
  category_id: '',
};

export default function TaskModal({ task, categories, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(emptyTask);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        priority: task.priority || 'medium',
        due_date: task.due_date || '',
        category_id: task.category_id || '',
      });
    } else {
      setForm(emptyTask);
    }
  }, [task]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave({ ...form, category_id: form.category_id || null, due_date: form.due_date || null }, task?.id);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="modal-card" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2 className="modal-title">{task ? 'Edit Task' : 'New Task'}</h2>

        <label className="field-label">Title</label>
        <input
          className="field-input"
          value={form.title}
          onChange={handleChange('title')}
          required
          placeholder="e.g. Finish project README"
        />

        <label className="field-label">Description</label>
        <textarea
          className="field-input"
          rows={3}
          value={form.description}
          onChange={handleChange('description')}
          placeholder="Optional details..."
        />

        <div className="modal-row">
          <div>
            <label className="field-label">Status</label>
            <select className="field-input" value={form.status} onChange={handleChange('status')}>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label className="field-label">Priority</label>
            <select className="field-input" value={form.priority} onChange={handleChange('priority')}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="modal-row">
          <div>
            <label className="field-label">Due Date</label>
            <input
              type="date"
              className="field-input"
              value={form.due_date || ''}
              onChange={handleChange('due_date')}
            />
          </div>
          <div>
            <label className="field-label">Category</label>
            <select className="field-input" value={form.category_id || ''} onChange={handleChange('category_id')}>
              <option value="">None</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="modal-actions">
          {task && (
            <button
              type="button"
              className="btn-danger"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          )}
          <div className="modal-actions-right">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
