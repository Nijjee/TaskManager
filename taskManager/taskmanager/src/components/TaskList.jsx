import TaskItem from './TaskItem';

function TaskList({ tasks, query = '', emptyText, onResetSearch }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>{emptyText}</p>
        {onResetSearch && (
          <button className="btn btn-ghost" onClick={onResetSearch}>
            Сбросить поиск
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} query={query} />
      ))}
    </div>
  );
}

export default TaskList;