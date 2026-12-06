import { useState } from 'react';
import { useTasks } from '../context/TasksContext';
import FavoriteButton from './FavoriteButton';

const PRIORITY_LABELS = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };

function highlight(title, query) {
  if (!query) return title;
  const lower = title.toLowerCase();
  const parts = [];
  let i = 0;
  let hit = lower.indexOf(query);
  let key = 0;
  while (hit !== -1) {
    if (hit > i) parts.push(title.slice(i, hit));
    parts.push(
      <mark key={key++} className="search-hit">
        {title.slice(hit, hit + query.length)}
      </mark>
    );
    i = hit + query.length;
    hit = lower.indexOf(query, i);
  }
  parts.push(title.slice(i));
  return parts;
}

function TaskItem({ task, query }) {
  const { editTask, toggleTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);

  const priority = task.priority || 'medium';

  function startEdit() {
    setDraftTitle(task.title);
    setDraftPriority(priority);
    setIsEditing(true);
  }

  function save() {
    if (!draftTitle.trim()) return;
    editTask(task.id, draftTitle, draftPriority);
    setIsEditing(false);
  }

  function cancel() {
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') cancel();
  }

  return (
    <div className={`task-item priority-${priority}${task.completed ? ' completed' : ''}`}>
      {task.completed && <span className="done-stamp">Сделано</span>}
      <FavoriteButton taskId={task.id} />

      {isEditing ? (
        <div className="task-edit">
          <input
            className="edit-input"
            value={draftTitle}
            onChange={e => setDraftTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Редактировать название задачи"
          />
          <select
            className="priority-select small"
            value={draftPriority}
            onChange={e => setDraftPriority(e.target.value)}
            aria-label="Приоритет задачи"
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
        </div>
      ) : (
        <span
          className="task-title"
          onDoubleClick={startEdit}
          title="Двойной клик — редактировать"
        >
          {highlight(task.title, query)}
        </span>
      )}

      {!isEditing && (
        <span className={`priority-badge ${priority}`}>{PRIORITY_LABELS[priority]}</span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="btn btn-primary" onClick={save} disabled={!draftTitle.trim()}>
              Сохранить
            </button>
            <button className="btn btn-ghost" onClick={cancel}>Отмена</button>
          </>
        ) : (
          <>
            <button className="btn btn-ghost" onClick={startEdit}>Изменить</button>
            <button className="btn btn-success" onClick={() => toggleTask(task.id)}>
              {task.completed ? 'Вернуть' : 'Готово'}
            </button>
            <button className="btn btn-danger" onClick={() => deleteTask(task.id)}>
              Удалить
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;