import { NewTodoFrom } from "./NewToDoForm";
import "./styles.css"
import { useEffect, useState } from "react";
import { TodoList } from "./TodoList";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const localValue = localStorage.getItem("ITEMS");
    if (localValue == null) return []
    return JSON.parse(localValue)
  })

  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos));
  }, [todos]);



  function addTodo(title) {
    setTodos((currentTodos) => {
      return [
        ...currentTodos,
        { id: crypto.randomUUID(), title, isCompleted: false }
      ]
    })
  }

  // 定义事件处理函数 Event Handler，处理复选框切换(切换待办事项完成状态)
  function toggleTodo(id, isCompleted) {
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) {
          return { ...todo, isCompleted }  // spread out, 并更新id匹配上的那个 todo 的 isCompleted属性（property） ，把属性值 替换为 传入的参数
        }
        return todo
      })
    })
  }

  function deleteTodo(id) {
    setTodos(currentTodos => {
      return currentTodos.filter(todo => todo.id !== id)
    })
  }

  return (
  <>
    <NewTodoFrom  onSubmit={addTodo} />
    <h1 className="header">Todo List</h1>
    <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />

  </>
  )
}