import { useState } from 'react';
import FavoriteButton from './FavoriteButton';

const PRIORITY_LABELS = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const priority = task.priority || 'medium';

  function startEditing() {
    setEditValue(task.title);
    setIsEditing(true);
  }

  function handleSave() {
    if (editValue.trim()) {
      editTask(task.id, editValue);
    } else {
      setEditValue(task.title); // пустой текст — откатываем
    }
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditValue(task.title);
      setIsEditing(false);
    }
  }

  return (
    <div
      className={`task-item priority-${priority} ${task.completed ? 'completed' : ''}`}
    >
      <FavoriteButton taskId={task.id} />

      {isEditing ? (
        <input
          className="task-edit-input"
          value={editValue}
          onChange={e => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className="task-title"
          onDoubleClick={startEditing}
          title="Двойной клик — редактировать"
        >
          {task.title}
        </span>
      )}

      <span className={`priority-badge ${priority}`}>
        {PRIORITY_LABELS[priority]}
      </span>

      <div className="task-actions">
        {isEditing ? (
          <button className="btn btn-primary" onMouseDown={e => e.preventDefault()} onClick={handleSave}>
            Сохранить
          </button>
        ) : (
          <button className="btn" onClick={startEditing}>✎ Изменить</button>
        )}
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