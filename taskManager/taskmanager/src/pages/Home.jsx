import { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { priorityOrder, PRIORITIES } from '../priorities';

const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'completed', label: 'Выполненные' },
];

const SORTS = [
  { key: 'priority', label: 'По приоритету' },
  { key: 'newest', label: 'Сначала новые' },
  { key: 'alphabet', label: 'По алфавиту' },
];

function Home({ tasks, addTask, deleteTask, toggleTask, changePriority, clearCompleted }) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('priority');
  const [priorityFilter, setPriorityFilter] = useState('all');

  let visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  if (priorityFilter !== 'all') {
    visibleTasks = visibleTasks.filter(
      (task) => (task.priority || 'medium') === priorityFilter
    );
  }

  visibleTasks = [...visibleTasks].sort((a, b) => {
    if (sort === 'priority') {
      return priorityOrder(b.priority) - priorityOrder(a.priority) || b.id - a.id;
    }
    if (sort === 'newest') return b.id - a.id;
    return a.title.localeCompare(b.title, 'ru');
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <main className="container">
      <header className="page-header">
        <h1>Мои задачи</h1>
        <p className="page-subtitle">
          {tasks.length} всего · {tasks.length - completedCount} активных ·{' '}
          {completedCount} выполненных
        </p>
      </header>

      <TaskForm addTask={addTask} />

      <div className="toolbar">
        <div className="filter-group" role="tablist" aria-label="Фильтр по статусу">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              className={`chip${filter === f.key ? ' chip-active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="filter-group" aria-label="Фильтр по приоритету">
          <button
            className={`chip${priorityFilter === 'all' ? ' chip-active' : ''}`}
            onClick={() => setPriorityFilter('all')}
          >
            Любой приоритет
          </button>
          {Object.entries(PRIORITIES).map(([key, val]) => (
            <button
              key={key}
              className={`chip chip-priority-${key}${priorityFilter === key ? ' chip-active' : ''}`}
              onClick={() => setPriorityFilter(key)}
            >
              {val.label}
            </button>
          ))}
        </div>

        <div className="toolbar-right">
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Сортировка"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>

          {completedCount > 0 && (
            <button className="btn btn-ghost" onClick={clearCompleted}>
              Очистить выполненные
            </button>
          )}
        </div>
      </div>

      <TaskList
        tasks={visibleTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
        changePriority={changePriority}
      />
    </main>
  );
}

export default Home;
