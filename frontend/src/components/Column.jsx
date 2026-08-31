import TaskCard from './TaskCard';

export default function Column({ title, status, tasks, categories, onTaskClick, onDragStart, onDrop }) {
  const handleDragOver = (e) => e.preventDefault();

  return (
    <div
      className="kanban-column"
      onDragOver={handleDragOver}
      onDrop={(e) => onDrop(e, status)}
    >
      <div className="column-header">
        <h3>{title}</h3>
        <span className="column-count">{tasks.length}</span>
      </div>
      <div className="column-body">
        {tasks.length === 0 && <p className="column-empty">No tasks here yet</p>}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            categories={categories}
            onClick={onTaskClick}
            onDragStart={onDragStart}
          />
        ))}
      </div>
    </div>
  );
}
