import { useEffect, useState } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stats from './pages/Stats';

const VALID_PRIORITIES = ['low', 'medium', 'high'];

function normalizeTask(raw) {
  if (!raw || typeof raw !== 'object') return null;
  // Пропускаем объекты без обязательных полей (например, данные из старых версий приложения)
  if (typeof raw.title !== 'string' || raw.id === undefined || raw.id === null) return null;
  return {
    id: Number(raw.id) || Date.now(),
    title: raw.title,
    priority: VALID_PRIORITIES.includes(raw.priority) ? raw.priority : 'medium',
    completed: Boolean(raw.completed),
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  };
}

function loadTasks() {
  try {
    const saved = localStorage.getItem('tasks');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeTask).filter(Boolean);
  } catch (e) {
    console.warn('Не удалось прочитать задачи из localStorage:', e);
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (e) {
      console.warn('Не удалось сохранить задачи в localStorage:', e);
    }
  }, [tasks]);

  function addTask(title, priority) {
    const newTask = {
      id: Date.now(),
      title,
      priority: priority || 'medium',
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function changePriority(id, priority) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, priority } : task))
    );
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((task) => !task.completed));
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
              changePriority={changePriority}
              clearCompleted={clearCompleted}
            />
          }
        />
        <Route path="/stats" element={<Stats tasks={tasks} />} />
      </Routes>
    </>
  );
}

export default App;
