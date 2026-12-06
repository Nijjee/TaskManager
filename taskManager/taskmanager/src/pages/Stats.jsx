import { useTasks } from '../context/TasksContext';

const PRIORITIES = [
  { value: 'high', label: 'Высокий' },
  { value: 'medium', label: 'Средний' },
  { value: 'low', label: 'Низкий' },
];

function Stats() {
  const { tasks } = useTasks();
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const active = total - done;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <main className="container">
      <div className="page-head">
        <h1 className="page-title">Статистика</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <span className="stat-num">{total}</span>
          <span className="stat-label">Всего задач</span>
        </div>
        <div className="stat-card active">
          <span className="stat-num">{active}</span>
          <span className="stat-label">Активных</span>
        </div>
        <div className="stat-card done">
          <span className="stat-num">{done}</span>
          <span className="stat-label">Выполнено</span>
        </div>
      </div>

      <section className="panel">
        <div className="progress-row">
          <h2 className="panel-title">Прогресс</h2>
          <span className="progress-pct">{percent}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <p className="panel-hint">
          {total === 0
            ? 'Пока нет задач — добавьте первую на главной странице'
            : percent === 100
              ? 'Все задачи выполнены — отличная работа.'
              : `Осталось выполнить: ${active}`}
        </p>
      </section>

      <section className="panel">
        <h2 className="panel-title">По приоритетам</h2>
        <div className="prio-rows">
          {PRIORITIES.map(({ value, label }) => {
            const count = tasks.filter(t => (t.priority || 'medium') === value).length;
            const width = total ? (count / total) * 100 : 0;
            return (
              <div className="prio-row" key={value}>
                <span className={`priority-badge ${value}`}>{label}</span>
                <div className="prio-meter">
                  <div className={`prio-meter-fill ${value}`} style={{ width: `${width}%` }} />
                </div>
                <span className="prio-count">{count}</span>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Stats;