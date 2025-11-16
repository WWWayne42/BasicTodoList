import { useState } from "react";

export function NewTodoFrom({ onSubmit }){  // 接收 props 参数,解构赋值获取 props.onSubmit
  const [newItem, setNewItem] = useState("")

  // 定义事件处理函数 Event Handler，处理表单提交
  function handleSubmit(e) {
    e.preventDefault()

    if (newItem === "") {return}

    onSubmit(newItem) // 这是destructuring 调用 props.onSubmit，传入 newItem 参数

    setNewItem("")
  }
    return (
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
    )
}