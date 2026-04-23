import {useState, useEffect} from 'react'
import TaskList from './TaskList'
import Hello from './Hello'
import TaskForm from './TaskForm'
import {tasks as data} from './tasks'

function App() {

    const [tasks, setTasks] = useState([])

    useEffect(()=>{
        setTasks(data)
    },[])

    function createTask(taskTitle){
        setTasks([...tasks, {
          title: taskTitle,
          id: tasks.length,
          description: "nueva tarea"
        }
        ])
    }

  return (
    <div>
      <Hello />
      <TaskForm createTask={createTask}/>
      <TaskList tasks={tasks}/>
    </div>
  )
}

export default App
