import { CheckCircle2, ClipboardList, ListTodo, Timer } from 'lucide-react';
import { getStats } from '../utils/taskUtils';

function StatsBar({ tasks }) {
  const stats = getStats(tasks);

  return (
    <section className="stats-grid" aria-label="Task summary">
      <div className="stat-item">
        <ClipboardList aria-hidden="true" />
        <span>Total</span>
        <strong>{stats.total}</strong>
      </div>
      <div className="stat-item">
        <ListTodo aria-hidden="true" />
        <span>To do</span>
        <strong>{stats.todo}</strong>
      </div>
      <div className="stat-item">
        <Timer aria-hidden="true" />
        <span>In progress</span>
        <strong>{stats['in-progress']}</strong>
      </div>
      <div className="stat-item">
        <CheckCircle2 aria-hidden="true" />
        <span>Done</span>
        <strong>{stats.done}</strong>
      </div>
    </section>
  );
}

export default StatsBar;
