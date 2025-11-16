import {TodoItem} from "./TodoItem"

export function TodoList({todos, toggleTodo, deleteTodo}) {
    return(
    <ul className="list">
      {todos.length === 0 && "No Todos"}
      {todos.map(todo=> {
        return (
            <TodoItem {...todo} key={todo.id} 
            toggleTodo={toggleTodo} deleteTodo={deleteTodo}/> 
        )
      })}
    </ul>
    )
}



/* 
 {...todo} 等同于传递以下 props:
    id={todo.id} 
    isCompleted={todo.isCompleted} 
    title={todo.title} 
*/
