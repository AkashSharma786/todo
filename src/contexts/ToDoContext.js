import { createContext, useContext } from "react";

export const ToDoContext = createContext({
    todos:[
       
    ],
    addTodo: (text) => {},
    removeTodo: (id) => {},
    toggleConmplete: (id) => {}
});

export const useToDo = () => {
  return useContext(ToDoContext);
};

