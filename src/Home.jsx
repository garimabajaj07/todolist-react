import { useState } from "react";
import Form from "./Form.jsx";
import List from "./List.jsx";
import './Home.css'
import { use } from "react";


function Home() {
    const [input, setInput] = useState('')
    const [tasks, setTasks] = useState([])
    const [isEdit, setIsEditing] = useState(false)
    const [editId, setEditId] = useState(null)

    function handleSubmit(e) {
        e.preventDefault()
        if (isEdit) {
            setTasks(
                tasks.map((obj) => {
                    
                    // return obj.id == editId ? { ...obj, task: input } : obj 

                    if (obj.id == editId) {
                        // if this is the task being edited
                        return { ...obj, task: input }
                    } else {
                        // otherwise return the task as it is
                        return obj
                    }
                })
            )
            //reset so new task can be added
            setEditId(null)
            setIsEditing(false)
        }


        else setTasks([...tasks, { id: Date.now(), task: input }])
        setInput("")
    }
    function handleEdit(idToEdit) {
        setIsEditing(true)
        setEditId(idToEdit)// making it global so can be used in handlesubmit
        //targeting the text
        const objToEdit = tasks.find((obj) => { return obj.id == idToEdit })
        setInput(objToEdit.task)

    }
    function handleDelete(idToDelete) {
        setTasks(
            tasks.filter((obj) => {
                return obj.id != idToDelete
            })

        )

    }

    function handleCompletion(e, idToMarkComplete) {
        setTasks(
            tasks.map((obj) => {
                return obj.id == idToMarkComplete
                    ? e.target.checked
                        ? { ...obj, completed: true } : { ...obj, completed: false }
                    : obj;
            })
        )

    }

    return (
        <>
            <Form input={input} setInput={setInput} handleSubmit={handleSubmit} />
            <List tasks={tasks} handleDelete={handleDelete} handleEdit={handleEdit} handleCompletion={handleCompletion} />
        </>
    )
}

export default Home