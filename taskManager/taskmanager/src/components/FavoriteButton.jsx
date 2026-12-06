import { useFavorites } from '../context/FavoritesContext';

function FavoriteButton({ taskId }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(taskId);

  return (
    <button
      className={`favorite-btn${active ? ' active' : ''}`}
      onClick={() => toggleFavorite(taskId)}
      title={active ? 'Убрать из избранного' : 'В избранное'}
      aria-pressed={active}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" strokeLinejoin="round">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    </button>
  );
}

export default FavoriteButton;