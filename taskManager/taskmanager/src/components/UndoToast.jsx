import { useTasks } from '../context/TasksContext';

function UndoToast() {
  const { undoState, undoDelete, dismissUndo } = useTasks();

  if (!undoState) return null;

  return (
    <div className="undo-toast" role="status">
      <span className="undo-text">Удалено: {undoState.task.title}</span>
      <button className="btn btn-primary btn-sm" onClick={undoDelete}>Вернуть</button>
      <button className="undo-close" onClick={dismissUndo} title="Закрыть" aria-label="Закрыть">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}

export default UndoToast;