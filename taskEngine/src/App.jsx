import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(title) {
    tasks.push({id: Date.now(), title, completed: false});
    setTasks(tasks);
  }

  function completeTask(id){
    setTasks(tasks.map(t => t.id === id 
      ? {...tasks, completed: true}
      : tasks))
  }

  function removeTask(id){
    setTasks(tasks.filter(t => t.id !== id))
  }

  console.log("RENDER", tasks);
  return (
    <>
    <div className='flex flex-col min-h-screen p-20'>
        <div>
            <label htmlFor=""> Task Engine </label>
            <button className='button' onClick={() => addTask("Learn React")}>Add task</button>
        </div>

        <div>
            <ul className='flex flex-col space-y-2'>
          {tasks.map(task => (
            <li key={task.id}>
              {task.title}
              {task.completeTask}
              <button className='button' onClick={() => completeTask(task.id)}>Complete</button>
              <button className='button' onClick={() => removeTask(task.id)}>Remove</button>
            </li>
          ))}
        </ul>
        </div>
    </div>
      

      
    </>
  )
}

export default App
