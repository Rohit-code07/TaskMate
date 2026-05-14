import React, { useEffect, useState } from 'react'
import Header from './component/Header'
import './App.css'
import './component/TaskFrom'
import TaskFrom from './component/TaskFrom'
import Tasklist from './component/Tasklist'
 

const App = () => {
const [tasklist, setTasklist] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [];

});
useEffect(() => {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasklist)
  );
}, [tasklist]);
  const [task,setTask]=useState({});
const [theme, setTheme] = useState(() => {

  return localStorage.getItem("theme")
    || "theme1";

});
useEffect(() => {

  localStorage.setItem(
    "theme",
    theme
  );

}, [theme]);
  return (
    <div className={`app ${theme}`}>
    <Header  theme={theme}
    setTheme={setTheme}
    /> 
    <TaskFrom tasklist={tasklist} 
    setTasklist={setTasklist}
    task={task}
    setTask={setTask}
    />
    <Tasklist tasklist={tasklist} 
    setTasklist={setTasklist}
    task={task}
    setTask={setTask}
    />
   <div className="line"></div>
    </div>
  )
}

export default App
