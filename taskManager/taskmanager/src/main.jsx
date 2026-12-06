import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { FavoritesProvider } from './context/FavoritesContext';
import { TasksProvider } from './context/TasksContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <TasksProvider>
          <App />
        </TasksProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>
);