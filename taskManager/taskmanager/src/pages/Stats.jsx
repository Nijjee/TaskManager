import { PRIORITIES } from '../priorities';

function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const byPriority = Object.entries(PRIORITIES).map(([key, val]) => {
    const list = tasks.filter((t) => (t.priority || 'medium') === key);
    return {
      key,
      label: val.label,
      total: list.length,
      done: list.filter((t) => t.completed).length,
    };
  });

  return (
    <main className="container">
      <header className="page-header">
        <h1>Статистика</h1>
        <p className="page-subtitle">Обзор ваших задач по приоритетам</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{total}</h2>
          <p>Всего задач</p>
        </div>
        <div className="stat-card stat-card-active">
          <h2>{active}</h2>
          <p>Активные</p>
        </div>
        <div className="stat-card stat-card-completed">
          <h2>{completed}</h2>
          <p>Выполненные</p>
        </div>
        <div className="stat-card stat-card-percent">
          <h2>{percent}%</h2>
          <p>Прогресс</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      <section className="priority-stats">
        <h2 className="section-title">По приоритетам</h2>
        {byPriority.map((p) => {
          const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
          return (
            <div key={p.key} className={`priority-row priority-${p.key}`}>
              <span className="priority-row-label">{p.label}</span>
              <div className="priority-row-bar">
                <div className="priority-row-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="priority-row-count">
                {p.done} / {p.total}
              </span>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default Stats;
