import { CalendarDays, CheckCircle2, Clock3, Edit3, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/taskUtils';

const statusLabels = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done'
};

function TaskList({ tasks, onEdit, onDelete, onStatusChange, loading }) {
  if (loading) {
    return (
      <div className="empty-state">
        <Clock3 aria-hidden="true" />
        <h3>Loading tasks</h3>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <CheckCircle2 aria-hidden="true" />
        <h3>No tasks found</h3>
        <p>Create a task or adjust the filters.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-card priority-${task.priority}`} key={task._id}>
          <div className="task-card-main">
            <div className="task-card-header">
              <h3>{task.title}</h3>
              <span className={`status-pill status-${task.status}`}>{statusLabels[task.status]}</span>
            </div>

            {task.description && <p>{task.description}</p>}

            <div className="task-meta">
              <span className={`priority-pill priority-pill-${task.priority}`}>{task.priority}</span>
              <span className={task.isOverdue ? 'overdue' : ''}>
                <CalendarDays aria-hidden="true" />
                {formatDate(task.dueDate)}
              </span>
            </div>
          </div>

          <div className="task-actions">
            <select
              aria-label={`Update status for ${task.title}`}
              value={task.status}
              onChange={(event) => onStatusChange(task, event.target.value)}
            >
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
            <button type="button" className="icon-button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`} title="Edit">
              <Edit3 aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-button danger"
              onClick={() => onDelete(task)}
              aria-label={`Delete ${task.title}`}
              title="Delete"
            >
              <Trash2 aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
