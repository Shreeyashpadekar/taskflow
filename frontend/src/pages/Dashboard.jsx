import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import KanbanBoard from '../components/KanbanBoard';
import TaskModal from '../components/TaskModal';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadData = useCallback(async () => {
    try {
      const [tasksRes, catsRes] = await Promise.all([
        api.get('/tasks', { params: search ? { search } : {} }),
        api.get('/categories'),
      ]);
      setTasks(tasksRes.data.tasks);
      setCategories(catsRes.data.categories);
    } catch (err) {
      setErrorMsg('Failed to load your tasks. Please refresh.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timeout = setTimeout(loadData, 250); // debounce search
    return () => clearTimeout(timeout);
  }, [loadData]);

  const openNewTask = () => {
    setActiveTask(null);
    setModalOpen(true);
  };

  const openEditTask = (task) => {
    setActiveTask(task);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveTask(null);
  };

  const handleSave = async (formData, taskId) => {
    try {
      if (taskId) {
        const { data } = await api.put(`/tasks/${taskId}`, formData);
        setTasks((prev) => prev.map((t) => (t.id === taskId ? data.task : t)));
      } else {
        const { data } = await api.post('/tasks', formData);
        setTasks((prev) => [data.task, ...prev]);
      }
      closeModal();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to save task.');
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      closeModal();
    } catch (err) {
      setErrorMsg('Failed to delete task.');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === newStatus) return;

    // optimistic update
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)));
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
    } catch (err) {
      loadData(); // revert on failure
    }
  };

  return (
    <div className="dashboard">
      <Navbar search={search} onSearchChange={setSearch} onNewTask={openNewTask} />

      {errorMsg && <div className="banner-error">{errorMsg}</div>}

      {loading ? (
        <div className="loading-screen">Loading your board...</div>
      ) : (
        <KanbanBoard
          tasks={tasks}
          categories={categories}
          onTaskClick={openEditTask}
          onStatusChange={handleStatusChange}
        />
      )}

      {modalOpen && (
        <TaskModal
          task={activeTask}
          categories={categories}
          onClose={closeModal}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
