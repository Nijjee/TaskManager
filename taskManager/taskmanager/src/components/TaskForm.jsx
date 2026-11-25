import { useState } from 'react';
import { PRIORITIES } from '../priorities';

function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === '') return;
    addTask(title.trim(), priority);
    setTitle('');
    setPriority('medium');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-form-input"
        placeholder="Введите новую задачу…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Название задачи"
      />
      <div className="priority-picker" role="radiogroup" aria-label="Приоритет">
        {Object.entries(PRIORITIES).map(([key, val]) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={priority === key}
            className={`priority-option priority-${key}${priority === key ? ' selected' : ''}`}
            onClick={() => setPriority(key)}
          >
            {val.label}
          </button>
        ))}
      </div>
      <button type="submit" className="btn btn-primary">
        Добавить
      </button>
    </form>
  );
}

export default TaskForm;
