import { RefreshCcw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import TaskFilters from './components/TaskFilters';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import StatsBar from './components/StatsBar';
import Toast from './components/Toast';
import { createTask, deleteTask, getApiError, getTasks, updateTask } from './services/api';
import { emptyTask, toInputDate, validateTaskForm } from './utils/taskUtils';

const initialFilters = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  sortOrder: 'desc'
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [formData, setFormData] = useState(emptyTask);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const queryParams = useMemo(() => {
    return Object.fromEntries(
      Object.entries(filters).filter(([, value]) => value !== '')
    );
  }, [filters]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => setToast(null), 3500);
  }, []);

  const loadTasks = useCallback(async () => {
    setLoading(true);

    try {
      const response = await getTasks(queryParams);
      setTasks(response.data);
    } catch (error) {
      showToast(getApiError(error), 'error');
    } finally {
      setLoading(false);
    }
  }, [queryParams, showToast]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const resetForm = () => {
    setFormData(emptyTask);
    setEditingTask(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateTaskForm(formData);

    if (Object.keys(errors).length > 0) {
      showToast(Object.values(errors)[0], 'error');
      return;
    }

    const payload = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate || null
    };

    setIsSubmitting(true);

    try {
      if (editingTask) {
        const updatedTask = await updateTask(editingTask._id, payload);
        setTasks((current) =>
          current.map((task) => (task._id === updatedTask._id ? updatedTask : task))
        );
        showToast('Task updated.');
      } else {
        const createdTask = await createTask(payload);
        setTasks((current) => [createdTask, ...current]);
        showToast('Task created.');
      }

      resetForm();
      loadTasks();
    } catch (error) {
      showToast(getApiError(error), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      dueDate: toInputDate(task.dueDate)
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (task) => {
    const shouldDelete = window.confirm(`Delete "${task.title}"?`);

    if (!shouldDelete) {
      return;
    }

    try {
      await deleteTask(task._id);
      setTasks((current) => current.filter((item) => item._id !== task._id));
      showToast('Task deleted.');
    } catch (error) {
      showToast(getApiError(error), 'error');
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      const updatedTask = await updateTask(task._id, { status });
      setTasks((current) =>
        current.map((item) => (item._id === task._id ? updatedTask : item))
      );
      showToast('Status updated.');
    } catch (error) {
      showToast(getApiError(error), 'error');
    }
  };

  return (
    <main className="app-shell">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <section className="intro">
        <div>
          <p className="eyebrow">MERN Task Tracker</p>
          <h1>Manage tasks without losing context.</h1>
          <p>
            Create, prioritize, filter, and update work from one responsive dashboard.
          </p>
        </div>
        <button className="secondary-button refresh-button" type="button" onClick={loadTasks}>
          <RefreshCcw aria-hidden="true" />
          Refresh
        </button>
      </section>

      <StatsBar tasks={tasks} />

      <section className="workspace">
        <TaskForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onCancelEdit={resetForm}
          editingTask={editingTask}
          isSubmitting={isSubmitting}
        />

        <section className="task-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Task board</p>
              <h2>All tasks</h2>
            </div>
            <span>{tasks.length} shown</span>
          </div>

          <TaskFilters filters={filters} setFilters={setFilters} />
          <TaskList
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            loading={loading}
          />
        </section>
      </section>
    </main>
  );
}

export default App;
