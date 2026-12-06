import { Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import UndoToast from './components/UndoToast';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Stats from './pages/Stats';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
      <UndoToast />
    </>
  );
}

export default App;