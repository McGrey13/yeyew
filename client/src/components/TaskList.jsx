import './TaskList.css';

const TaskList = ({ tasks, onEdit, onDelete, onUpdate }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks yet. Create your first task to get started!</p>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return '#0d9488';
      case 'Medium':
        return '#14b8a6';
      case 'Low':
        return '#5eead4';
      default:
        return '#94a3b8';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#14b8a6';
      case 'In Progress':
        return '#5eead4';
      case 'Pending':
        return '#94a3b8';
      default:
        return '#94a3b8';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleStatusChange = (task, newStatus) => {
    onUpdate(task._id, { ...task, status: newStatus });
  };

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task._id} className="task-card">
          <div className="task-header">
            <h3>{task.title}</h3>
            <div className="task-badges">
              <span
                className="priority-badge"
                style={{ backgroundColor: getPriorityColor(task.priority) }}
              >
                {task.priority}
              </span>
              <span
                className="status-badge"
                style={{ backgroundColor: getStatusColor(task.status) }}
              >
                {task.status}
              </span>
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            <span className="task-category"> {task.category}</span>
            <span className="task-date">{formatDate(task.dueDate)}</span>
          </div>

          <div className="task-actions">
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(task, e.target.value)}
              className="status-select"
              style={{ borderColor: getStatusColor(task.status) }}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            <button onClick={() => onEdit(task)} className="btn-edit">
              Edit
            </button>
            <button onClick={() => onDelete(task._id)} className="btn-delete">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;

