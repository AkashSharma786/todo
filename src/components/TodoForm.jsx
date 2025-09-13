import { useToDo } from "../contexts/ToDoContext";
import { useState } from "react";

function TodoElement() {
    const [text, setText] = useState("");
  const { addTodo } = useToDo();


  return (
    <div className="flex flex-row  justify-center w-11/12 h-15 rounded-2xl items-center justify-between  border-b border-gray-200 bg-amber-100">
      <input type="text" className="w-10/12 h-full rounded-2xl text-2xl p-2" 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="bg-green-500 w-1/4 h-full text-2xl text-amber-100 rounded-tr-2xl rounded-br-2xl cursor-pointer hover:bg-green-600 active:bg-green-800 active:text-amber-200"
      onClick={() => {
        addTodo(text)
        setText("");
      }}
      >Add</button>
    </div>
  );
}

export default TodoElement;