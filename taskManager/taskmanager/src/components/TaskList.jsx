import TaskItem from './TaskItem';

function TaskList({ tasks, deleteTask, toggleTask, changePriority }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <p>Задач пока нет. Добавьте первую!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          changePriority={changePriority}
        />
      ))}
    </div>
  );
}

export default TaskList;
