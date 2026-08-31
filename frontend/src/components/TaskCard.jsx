const PRIORITY_COLORS = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
};

export default function TaskCard({ task, categories, onClick, onDragStart }) {
  const category = categories.find((c) => c.id === task.category_id);

  const isOverdue =
    task.due_date && task.status !== 'done' && new Date(task.due_date) < new Date(new Date().toDateString());

  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onClick={() => onClick(task)}
    >
      <div className="task-card-top">
        <span
          className="priority-dot"
          style={{ backgroundColor: PRIORITY_COLORS[task.priority] }}
          title={`${task.priority} priority`}
        />
        {category && (
          <span className="category-chip" style={{ backgroundColor: category.color }}>
            {category.name}
          </span>
        )}
      </div>
      <h4 className="task-card-title">{task.title}</h4>
      {task.description && <p className="task-card-desc">{task.description}</p>}
      {task.due_date && (
        <div className={`task-card-due ${isOverdue ? 'overdue' : ''}`}>
          📅 {new Date(task.due_date).toLocaleDateString()}
        </div>
      )}
    </div>
  );
}
