import { useState } from 'react';

function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === '') return;
    addTask(title.trim());
    setTitle('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Введите новую задачу"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">Добавить</button>
    </form>
  );
}

export default TaskForm;