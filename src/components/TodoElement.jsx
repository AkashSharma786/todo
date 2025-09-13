import { useEffect } from "react";
import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useToDo } from "../contexts/ToDoContext";

function TodoElement({ id}) {
    const [isEditing, setIsEditing] = useState(false);
    const { todos , toggleComplete, modifyTodo, removeTodo  } = useToDo();

    let todo = todos.find((todo) => todo.id === id);
    if (!todo) {
        return null; // or some fallback UI
    }

    let { text, completed } = todo; 

  return (
    <div id={id} className="flex items-center justify-between h-15 border-b p-2 border-gray-200 w-11/12 bg-cyan-400 rounded-2xl">
      <div className="flex items-center w-3/4 h-full">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => toggleComplete(id)}
          className="mr-2"
        />


        <span className={`text-lg text-wrap ${completed ? 'line-through' : ''}  ${isEditing ? 'hidden' : ''}`}>
          {text}    
        </span>
        <input 
            type="text" 
            className={`rounded-2xl w-full h-full bg-gray-100 text-2xl p-2 outline-none ${isEditing && !completed ? '' : 'hidden'}`}
            value={text}
            
            onChange={(e) => { modifyTodo(id, e.target.value)}}
        />
      </div>
      <div className="flex flex-row  items-center gap-1 w-1/4 h-10/12 justify-around ">
        <button className="w-[32px]  h-[32px] flex items-center justify-center bg-blue-500 text-white rounded-full  hover:bg-blue-600 active:bg-blue-700"
            onClick={() => {
                if(completed) return;
                setIsEditing(!isEditing)
            }}
        >
            <FaEdit />
        </button>

        <button
            onClick={() => {removeTodo(id)}}
            className="w-[32px]  h-[32px] flex items-center justify-center bg-white rounded-full text-red-500 hover:text-red-700 active:text-red-900 active:bg-amber-300"
        >
            <MdDelete />
        </button>
      </div>
      

      
    </div>
  );
}

export default TodoElement;