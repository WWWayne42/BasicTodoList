import "./styles.css"
import { useState } from "react";

export default function App() {
  const [newItem, setNewItem] = useState("");
  const [todos, setTodos] = useState([]);

  // 定义事件处理函数 Event Handler，处理表单提交
  function handleSubmit(e) {
    e.preventDefault()

    setTodos((currentTodos) => {
      return [
        ...currentTodos,
        { id: crypto.randomUUID(), title: newItem, isCompleted: false }
      ]
    })
    setNewItem("");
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
    {/* 原来的写法：<form onSubmit={handleSubmit}></form> */}
    <form onSubmit={e => handleSubmit(e)} className="new-item-form"> 
      <div className="form-row"> 
        <label htmlFor="item">New Item</label>
        {/* 
        onChange事件监听器，当事件发生的时候，获取输入的文本
        e 是事件对象（event object），由React自动传入（可以看做是：事件参数）
        e.target 是触发事件的元素，在这里是输入框（input element）
        e.target.value 是输入框当前的值（current value of the input field）

        通过 setNewItem(e.target.value)，我们将输入框的值更新到 React 状态中
        这使得输入框成为一个受控组件，其值由 React 状态管理
        */}
        <input 
        value={newItem} 
        onChange={e => setNewItem(e.target.value) }
        type="text" 
        id="item" />
      </div>
      <button className="btn">Add</button>
    </form>
    <h1 className="header">Todo List</h1>
    <ul className="list">
      {todos.length === 0 && "No Todos"}
      {todos.map(todo=> {
        return ( 
        <li key={todo.id}>
        {/* key 的作用是帮助 React 识别哪个元素发生了变化，提高性能 */}
        <label>
          {/* 
          onChange 事件监听器Event Listener；绑定事件处理函数Event Handler
          todo.id：当前任务的 ID
          e.target.checked：获取"复选框的"勾选状态
          */}
          <input 
          type="checkbox" 
          checked={todo.isCompleted}
          onChange={e => toggleTodo(todo.id, e.target.checked)} 
          /> 
          {todo.title}
        </label>

        {/* 
        理解两层函数的参数关系：
        
        onClick={() => deleteTodo(todo.id)}
                ↑↑              ↑
                ||              └─ 内层函数 deleteTodo 的参数
                ||                 来自 map 循环的 todo.id
                ||
                └└─ 外层箭头函数的参数列表(空)
                    这个函数被 React 调用,React 不需要传参
        
        执行流程：
        1. 渲染时: 创建箭头函数 () => deleteTodo(todo.id)
           此时 todo.id 的值被"捕获"(闭包)保存在函数内
        
        2. 点击时: React 调用这个箭头函数(不传参数)
           () => deleteTodo(todo.id)  // React 调用,无参数
           
        3. 箭头函数内部: 调用 deleteTodo 并传入之前捕获的 todo.id
           deleteTodo(todo.id)  // 调用 deleteTodo,传入 id 参数
        
        为什么外层函数不需要参数？
        - 因为我们不需要事件对象 e
        - todo.id 已经通过闭包捕获了,不需要从参数传入
        
        对比: onChange={e => toggleTodo(todo.id, e.target.checked)}
        - 这里箭头函数接收参数 e (事件对象)
        - 因为需要从事件对象获取 e.target.checked
        
        不使用箭头函数的替代方式：
        方式1: 提取为命名函数
          const handleDelete = () => deleteTodo(todo.id)
          然后: onClick={handleDelete}
        
        方式2: 使用传统 function 关键字（匿名函数）
          onClick={function() { deleteTodo(todo.id) }}
          
        三种写法等价：
          () => deleteTodo(todo.id)         // 箭头函数简写
          () => { deleteTodo(todo.id) }     // 箭头函数完整版
          function() { deleteTodo(todo.id) } // 传统函数
        */}
        <button 
        onClick={() => deleteTodo(todo.id)}
        className="btn btn-danger">Delete</button>
      </li>)
      })}
    </ul>
  </>
  )
}