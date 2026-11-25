import { PRIORITIES } from '../priorities';

function TaskItem({ task, deleteTask, toggleTask, changePriority }) {
  return (
    <div className={`task-item priority-${task.priority || 'medium'}${task.completed ? ' completed' : ''}`}>
      <button
        className="task-check"
        onClick={() => toggleTask(task.id)}
        aria-label={task.completed ? 'Отметить как невыполненную' : 'Отметить как выполненную'}
        title={task.completed ? 'Вернуть в активные' : 'Выполнено'}
      >
        {task.completed ? '✓' : ''}
      </button>

      <div className="task-body">
        <span className="task-title">{task.title}</span>
        <select
          className="task-priority-select"
          value={task.priority || 'medium'}
          onChange={(e) => changePriority(task.id, e.target.value)}
          aria-label="Приоритет задачи"
        >
          {Object.entries(PRIORITIES).map(([key, val]) => (
            <option key={key} value={key}>
              {val.label}
            </option>
          ))}
        </select>
      </div>

      <button
        className="btn btn-danger task-delete"
        onClick={() => deleteTask(task.id)}
        aria-label="Удалить задачу"
        title="Удалить"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskItem;
