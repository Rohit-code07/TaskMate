import React from 'react'

const TaskFrom = ({ tasklist, setTasklist, task, setTask }) => {

  const handlesubmit = (e) => {
    e.preventDefault();

    if (!task.name) return;

    const date = new Date();

    // UPDATE
    if (task.id) {

      const updatedTasks = tasklist.map((todo) =>
        todo.id === task.id
          ? {
              ...task,
              time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
            }
          : todo
      );

      setTasklist(updatedTasks);

    } else {

      // ADD
      const newTask = {
        id: Math.random() * 100,
        name: task.name,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
      };

      setTasklist([...tasklist, newTask]);
    }

    // CLEAR INPUT
    setTask({
      id: "",
      name: "",
      time: ""
    });
  };

  return (
    <div className='task-input-container'>

      <form
        className="task-input-box"
        onSubmit={handlesubmit}
      >

        <input
          type="text"
          placeholder="Enter your task..."
          className="task-input"
          value={task.name}
          onChange={(e) =>
            setTask({
              ...task,
              name: e.target.value
            })
          }
        />

        <button className="add-btn">
          {task.id ? "Update" : "Add"}
        </button>

      </form>

    </div>
  )
}

export default TaskFrom