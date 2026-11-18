import { useEffect, useState } from 'react'
import './App.css'
import {Routes, Route} from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Stats from './pages/Stats'


function App() {
  const [tasks, setTask] = useState(() =>{
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(()=>{
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);


  function addTask(title){
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };
    setTask({...tasks,newTask});
  }
  
  function deleteTask(id){
    setTask(tasks.filter(task => task.id !==id))
  }

  function toggleTask(id){
    setTask(tasks.map(task =>
      task.id === id ? {...task, completed: !task.completed} : task
    ));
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
      path="stats"
      element={<Stats tasks={tasks}/>}/>
    </Routes>
    </>
  )
}

export default App



