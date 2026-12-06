import { useState } from 'react';
import { useTasks } from '../context/TasksContext';

function TaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, priority);
    setTitle('');
    setPriority('medium');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Что нужно сделать?"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <select
        className="priority-select"
        value={priority}
        onChange={e => setPriority(e.target.value)}
        aria-label="Приоритет новой задачи"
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