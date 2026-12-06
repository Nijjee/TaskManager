import { useTasks } from '../context/TasksContext';
import { useFavorites } from '../context/FavoritesContext';
import TaskList from '../components/TaskList';

function Favorites() {
  const { tasks } = useTasks();
  const { isFavorite } = useFavorites();
  const favoriteTasks = tasks.filter(t => isFavorite(t.id));

  return (
    <main className="container">
      <div className="page-head">
        <h1 className="page-title">Избранное</h1>
        <span className="count-chip">{favoriteTasks.length}</span>
      </div>
      <p className="page-sub">Задачи, отмеченные звездой, собраны здесь</p>
      <TaskList
        tasks={favoriteTasks}
        emptyText="В избранном пусто. Нажмите на звезду у задачи, чтобы добавить её сюда."
      />
    </main>
  );
}

export default Favorites;