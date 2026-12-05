import TaskList from '../components/TaskList';
import { useFavorites } from '../context/FavoritesContext';

function Favorites({ tasks, editTask, deleteTask, toggleTask }) {
  const { isFavorite } = useFavorites();
  const favoriteTasks = tasks.filter(task => isFavorite(task.id));

  return (
    <main className="container">
      <div className="page-header">
        <h1>Избранное</h1>
        <span className="badge">{favoriteTasks.length}</span>
      </div>
      <p className="page-subtitle">
        Задачи, отмеченные звёздочкой, собраны здесь
      </p>
      <TaskList
        tasks={favoriteTasks}
        editTask={editTask}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
        emptyText="В избранном пусто. Нажмите на ☆ у задачи, чтобы добавить её сюда."
        emptyIcon="⭐"
      />
    </main>
  );
}

export default Favorites;