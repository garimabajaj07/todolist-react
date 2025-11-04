import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
function List({ tasks, handleDelete, handleEdit, handleCompletion }) {
    return (
        <ul>
            {tasks.map((obj) => {
                return (
                    <li key={obj.id} className={obj.completed == true ? "completed" : ""}>
                        <input type="checkbox" onClick={(e) => handleCompletion(e, obj.id)} />
                        <span>{obj.task}</span>
                        <p><CiEdit onClick={() => handleEdit(obj.id)} /></p>
                        <p><MdDelete onClick={() => handleDelete(obj.id)} />
                        </p>
                    </li>
                );
            })}

        </ul>
    )
}

export default List