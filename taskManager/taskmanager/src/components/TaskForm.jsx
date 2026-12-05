import { useState } from 'react';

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
        placeholder="Введите новую задачу"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <select
        className="priority-select"
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>
      <button type="submit" className="btn btn-primary">Добавить</button>
    </form>
  );
}

export default TaskForm;