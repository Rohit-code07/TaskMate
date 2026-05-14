import React from 'react'
import { Pencil, Trash2 } from "lucide-react";

const Tasklist = ({tasklist,setTasklist,task,setTask}) => {

  const handleEdit=(id)=>{
    const selectedTask=tasklist.find(todo=> todo.id===id);
    setTask(selectedTask);
  }
  const handleDelete = (id) => {
  const updatedTasklist = tasklist.filter(
    (todo) => todo.id !== id
  );

  setTasklist(updatedTasklist);
};
  return (
    <div className='todo-container'>
     <div className="todo-header">
      <div className="todo-title">
      <h3>Todo</h3>

      <div className="task-count">
      {tasklist.length}
      </div>  
      </div>
      <button className='clear-btn' onClick={()=>{setTasklist([])}}>Clear All</button>
      </div>
      <div className="task-wrapper">

      {tasklist.map((task, index) => (
               <ul key={index}>
               <div className="task-card">

          <div className="task-content">
            <h4>{task.name}</h4>
            <p>{task.time}</p>
          </div>

         <div className="task-icons">
            <span onClick={()=>handleEdit(task.id)}><Pencil size={18} color='blue'/></span>
            <span onClick={()=>handleDelete(task.id) }><Trash2 size={18}  color='red'/></span>
          </div>

       </div>
               </ul>))}
    </div>

</div>
  )
}

export default Tasklist
