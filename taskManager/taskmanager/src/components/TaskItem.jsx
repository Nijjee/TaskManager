import FavoriteButton from './FavoriteButton';

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <FavoriteButton taskId={task.id} />
      <span className="task-title">{task.title}</span>
      <div className="task-actions">
        <button className="btn btn-success" onClick={() => toggleTask(task.id)}>
          {task.completed ? 'Вернуть' : 'Готово'}
        </button>
        <button className="btn btn-danger" onClick={() => deleteTask(task.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}

export default TaskItem;