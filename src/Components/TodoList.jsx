import React, { useState } from 'react'

const TodoList = () => {

  const [todo, setTodo] = useState([]);

  const [newTodo, setNewTodo] = useState("");

  const addNewTask = () => {
    setTodo([...todo, newTodo]);
    setNewTodo("");
  }

  const updateTodoValue = (event) => {
    setNewTodo(event.target.value);
    
  }

  const deleteTask = (indexToRemove) => {
   setTodo((prev) => prev.filter((_, idx) => idx != indexToRemove));
  }

  return (
    <div>
      <input type="text" placeholder='Add a task' value={newTodo}  onChange={updateTodoValue}/>

      <button onClick={addNewTask}>Add Task</button>
       <br />
       <br />
       

       <hr />
      <h4>Task Todo</h4>
      <div>
        <ul>
          {todo.map((todo, idx) => (
            <div key={idx}>
              <li>{todo}</li>
              <button onClick={() => deleteTask(idx)}>Delete</button>
            </div>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TodoList
