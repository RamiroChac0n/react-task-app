import {tasks as data} from './tasks'
import {useState, useEffect} from 'react'

function TaskList() {

    const [tasks, setTasks] = useState([])

    useEffect(()=>{
        setTasks(data)
    },[])

    if(tasks.length == 0){
        return <h1>No hay tareas aún</h1>
    }

  return (
    <div>
      <h2>TaskList</h2>
      {
        tasks.map(task => (
        <div key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>{task.status}</p>
        </div>
        ))
      }
    </div>
  )
}

export default TaskList
TaskList