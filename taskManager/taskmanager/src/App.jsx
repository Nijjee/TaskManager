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
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { removeFavorite } = useFavorites();

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    const newTask = { id: Date.now(), title, completed: false };
    setTasks(prev => [...prev, newTask]); // было {...tasks, newTask} — это ломало состояние
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
    removeFavorite(id); // не оставляем «мёртвые» ID в избранном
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