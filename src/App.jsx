import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")

  function addTask() {
    if (newTask.trim() === "") return
    const taskObject = {
      text: newTask,
      completed: false
    }
    setTasks([...tasks, taskObject])
    setNewTask("")
  }

// Delete taks
  function deleteTask(taskIndex) {
    setTasks(tasks.filter((_, index) => index !== taskIndex))
  }


  function toggleTask(taskIndex) {
    const updatedTasks = tasks.map((task, index) => {
      if (index === taskIndex) {
        return {
          ...task,
          completed: !task.completed
        }
      }
      return task
    })
    setTasks(updatedTasks)
  }

  return (
    <div style={{padding: "20px", maxWidth:"400px"}}>
      
      <h1>Task Manager</h1>
      
      <input 
      type='text' 
      placeholder='Enter a task'
      value={newTask}
      onChange={(e) => setNewTask(e.target.value)}
      />
      
      <button onClick={addTask} style={{marginLeft: "10px"}}>Add</button>

      <ul>
        {tasks.map((task, index) => (
          <li 
            key={index}
            style={{
              marginTop:'8px',
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? 'gray' : 'black',
              }}
              >
              <span
                onClick={() => toggleTask(index)}
                style={{ cursor: 'pointer '}}
              >
                {task.text}
              </span>
          <button
            onClick={() => deleteTask(index)}
            style={{marginLeft:'10px'}}
          >
            ❌
          </button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default App