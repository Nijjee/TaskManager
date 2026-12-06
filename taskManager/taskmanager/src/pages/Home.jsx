import { useMemo, useState } from 'react';
import { useTasks } from '../context/TasksContext';
import TaskForm from '../components/TaskForm';
import SearchBar from '../components/SearchBar';
import TaskList from '../components/TaskList';

const FILTERS = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
];

function Home() {
  const { tasks } = useTasks();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const visibleTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'active' && task.completed) return false;
      if (filter === 'completed' && !task.completed) return false;
      if (trimmedQuery && !task.title.toLowerCase().includes(trimmedQuery)) return false;
      return true;
    });
  }, [tasks, filter, trimmedQuery]);

  const emptyText = trimmedQuery
    ? `По запросу «${query.trim()}» ничего не найдено`
    : tasks.length === 0
      ? 'Задач пока нет — добавьте первую!'
      : 'Здесь пусто — попробуйте другой фильтр';

  return (
    <main className="container">
      <div className="page-head">
        <h1 className="page-title">Мои задачи</h1>
        <span className="count-chip">{tasks.length}</span>
      </div>

      <TaskForm />

      <SearchBar value={query} onChange={setQuery} />

      {trimmedQuery && (
        <p className="search-meta" role="status">
          Найдено: <b>{visibleTasks.length}</b> из {tasks.length} по запросу «{query.trim()}»
        </p>
      )}

      <div className="filters">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            className={filter === value ? 'active' : ''}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <TaskList
        tasks={visibleTasks}
        query={trimmedQuery}
        emptyText={emptyText}
        onResetSearch={trimmedQuery ? () => setQuery('') : undefined}
      />
    </main>
  );
}

export default Home;