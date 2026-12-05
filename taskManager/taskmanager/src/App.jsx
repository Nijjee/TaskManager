import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stats from './pages/Stats';
import Favorites from './pages/Favorites';
import { useFavorites } from './context/FavoritesContext';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      if (!saved) return [];
      // миграция: у старых задач может не быть priority
      return JSON.parse(saved).map(task => ({
        ...task,
        priority: task.priority || 'medium',
      }));
    } catch {
      return [];
    }
  });

  const { removeFavorite } = useFavorites();

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title, priority = 'medium') {
    const newTask = { id: Date.now(), title, completed: false, priority };
    setTasks(prev => [...prev, newTask]);
  }

  function editTask(id, newTitle) {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, title: trimmed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
    removeFavorite(id);
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              tasks={tasks}
              addTask={addTask}
              editTask={editTask}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              tasks={tasks}
              editTask={editTask}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
            />
          }
        />
        <Route path="/stats" element={<Stats tasks={tasks} />} />
      </Routes>
    </>
  );
}

export default App;