import { useFavorites } from '../context/FavoritesContext';

function FavoriteButton({ taskId }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(taskId);

  return (
    <button
      type="button"
      className={`favorite-btn ${active ? 'active' : ''}`}
      onClick={() => toggleFavorite(taskId)}
      title={active ? 'Убрать из избранного' : 'Добавить в избранное'}
      aria-pressed={active}
    >
      {active ? '★' : '☆'}
    </button>
  );
}

export default FavoriteButton;