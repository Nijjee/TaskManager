import { createContext, useContext, useEffect, useState } from 'react';
import { useFavorites } from './FavoritesContext';

const TasksContext = createContext(null);

const SEED_TASKS = [
  { id: 1, title: 'Сдать отчёт по React преподавателю', priority: 'high', completed: false },
  { id: 2, title: 'Подготовить презентацию по базам данных', priority: 'high', completed: false },
  { id: 3, title: 'Разобрать конспекты по матанализу', priority: 'medium', completed: false },
  { id: 4, title: 'Купить продукты на неделю', priority: 'medium', completed: true },
  { id: 5, title: 'Позвонить бабушке в выходные', priority: 'low', completed: false },
  { id: 6, title: 'Полить цветы и убрать на столе', priority: 'low', completed: true },
];

function loadTasks() {
  try {
    const saved = localStorage.getItem('tasks');
    if (saved === null) return SEED_TASKS;
    return JSON.parse(saved).map(t => ({ ...t, priority: t.priority || 'medium' }));
  } catch {
    return SEED_TASKS;
  }
}

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks);
  const [undoState, setUndoState] = useState(null);
  const { isFavorite, removeFavorite, addFavorite } = useFavorites();

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (!undoState) return;
    const timer = setTimeout(() => setUndoState(null), 6000);
    return () => clearTimeout(timer);
  }, [undoState]);

  function addTask(title, priority = 'medium') {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks(prev => [...prev, { id: Date.now(), title: trimmed, completed: false, priority }]);
  }

  function editTask(id, newTitle, newPriority) {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, title: trimmed, priority: newPriority || t.priority } : t
      )
    );
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id) {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return;
    const task = tasks[index];
    const wasFavorite = isFavorite(id);
    if (wasFavorite) removeFavorite(id);
    setTasks(prev => prev.filter(t => t.id !== id));
    setUndoState({ task, index, wasFavorite });
  }

  function undoDelete() {
    if (!undoState) return;
    const { task, index, wasFavorite } = undoState;
    setTasks(prev => {
      if (prev.some(t => t.id === task.id)) return prev;
      const next = [...prev];
      next.splice(Math.min(index, next.length), 0, task);
      return next;
    });
    if (wasFavorite) addFavorite(task.id);
    setUndoState(null);
  }

  function dismissUndo() {
    setUndoState(null);
  }

  return (
    <TasksContext.Provider
      value={{ tasks, addTask, editTask, toggleTask, deleteTask, undoState, undoDelete, dismissUndo }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks должен вызываться внутри TasksProvider');
  return ctx;
}