import { use, useEffect, useState } from 'react'
import TodoElement from './components/TodoElement.jsx'
import TodoForm from './components/TodoForm.jsx'
import { ToDoContext, useToDo } from './contexts/ToDoContext.js'
function App() { 
  
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text: text, completed: false };
    setTodos([newTodo, ...todos]);
    console.log(todos);

  }
  const removeTodo = (id) => {
    const index = todos.findIndex((todo) => todo.id === id);
    if (index !== -1) {
      todos.splice(index, 1);
    }
    setTodos([...todos]);
    console.log(todos);

  }
  const toggleComplete = (id) => {
    const todo = todos.find((todo) => todo.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
    setTodos([...todos]);
    console.log(todos);

  }
  
  const modifyTodo = (id, newText) => {
    const todo = todos.find((todo) => todo.id === id);
    if (todo) {
      todo.text = newText;
    }
    setTodos([...todos]);
    console.log(todos);
  }

  useEffect(() => { 
    const todos = localStorage.getItem('todos');
    if (todos  ) {
      setTodos(JSON.parse(todos));
    }

   }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <>
    <ToDoContext value={{
      todos: todos,
      addTodo: addTodo,
      removeTodo: removeTodo,
      modifyTodo: modifyTodo,
      toggleComplete: toggleComplete
    }}>
      <div className='flex flex-col items-center justify-center fixed top-20 bg-yellow-950 gap-5 p-5 w-1/2 min-w-[350px] rounded-2xl max-h-10/12 '>
        <h1 className='text-2xl font-bold mb-4 text-amber-200'>Todo List</h1>
        <TodoForm />

        <div className='flex flex-col max-h-full w-full overflow-y-auto gap-2 items-center'>
          {todos.map(todo => (
            <TodoElement key={todo.id} id={todo.id} />
          ))}
        </div>
        
      </div>
    </ToDoContext>
      
      
    </>
  )
}

export default App
