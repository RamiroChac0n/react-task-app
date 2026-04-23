import { useState } from 'react'

function TaskForm({createTask}) {

    const [title, setTitle] = useState("")

    const handleSubmit = (e) =>{
        e.preventDefault()
        createTask(title)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Escribre tu tarea'
                    onChange={
                        function (e) {
                            setTitle(e.target.value)
                        }} />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default TaskForm
