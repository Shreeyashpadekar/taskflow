import Column from './Column';

const COLUMNS = [
  { key: 'todo', title: 'To Do' },
  { key: 'in_progress', title: 'In Progress' },
  { key: 'done', title: 'Done' },
];

export default function KanbanBoard({ tasks, categories, onTaskClick, onStatusChange }) {
  const handleDragStart = (e, task) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  const handleDrop = (e, newStatus) => {
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) onStatusChange(Number(taskId), newStatus);
  };

  return (
    <div className="kanban-board">
      {COLUMNS.map((col) => (
        <Column
          key={col.key}
          title={col.title}
          status={col.key}
          tasks={tasks.filter((t) => t.status === col.key)}
          categories={categories}
          onTaskClick={onTaskClick}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
}
