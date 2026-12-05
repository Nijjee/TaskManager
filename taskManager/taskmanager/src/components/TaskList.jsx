import TaskItem from './TaskItem';

function TaskList({
  tasks,
  deleteTask,
  toggleTask,
  editTask,
  emptyText = 'Задач пока нет — добавьте первую!',
  emptyIcon = '📝'
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span>{emptyIcon}</span>
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          editTask={editTask}
        />
      ))}
    </div>
  );
}

export default TaskList;