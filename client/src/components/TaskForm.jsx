import { CalendarDays, ClipboardList, Flag, Plus, Save, X } from 'lucide-react';
import { emptyTask, priorityOptions, statusOptions, validateTaskForm } from '../utils/taskUtils';

function TaskForm({ formData, setFormData, onSubmit, onCancelEdit, editingTask, isSubmitting }) {
  const errors = validateTaskForm(formData);
  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleReset = () => {
    if (editingTask) {
      onCancelEdit();
      return;
    }

    setFormData(emptyTask);
  };

  return (
    <form className="task-form" onSubmit={onSubmit} noValidate>
      <div className="form-header">
        <div>
          <p className="eyebrow">Task details</p>
          <h2>{editingTask ? 'Edit task' : 'Create task'}</h2>
        </div>
        <ClipboardList aria-hidden="true" />
      </div>

      <label className="field">
        <span>Title</span>
        <input
          name="title"
          type="text"
          placeholder="e.g. Prepare weekly report"
          value={formData.title}
          onChange={handleChange}
          maxLength="100"
          required
        />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>

      <label className="field">
        <span>Description</span>
        <textarea
          name="description"
          placeholder="Add useful context, notes, or acceptance criteria"
          value={formData.description}
          onChange={handleChange}
          maxLength="1000"
          rows="4"
        />
        {errors.description && <small className="field-error">{errors.description}</small>}
      </label>

      <div className="form-grid">
        <label className="field">
          <span>
            <Flag aria-hidden="true" />
            Priority
          </span>
          <select name="priority" value={formData.priority} onChange={handleChange}>
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.priority && <small className="field-error">{errors.priority}</small>}
        </label>

        <label className="field">
          <span>Status</span>
          <select name="status" value={formData.status} onChange={handleChange}>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.status && <small className="field-error">{errors.status}</small>}
        </label>
      </div>

      <label className="field">
        <span>
          <CalendarDays aria-hidden="true" />
          Due date
        </span>
        <input name="dueDate" type="date" value={formData.dueDate} onChange={handleChange} />
        {errors.dueDate && <small className="field-error">{errors.dueDate}</small>}
      </label>

      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={hasErrors || isSubmitting}>
          {editingTask ? <Save aria-hidden="true" /> : <Plus aria-hidden="true" />}
          {editingTask ? 'Save changes' : 'Add task'}
        </button>
        <button className="secondary-button" type="button" onClick={handleReset}>
          <X aria-hidden="true" />
          {editingTask ? 'Cancel' : 'Clear'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
