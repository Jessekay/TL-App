import { CirclePlus } from 'lucide-react'
import TodoItem from './components/ToDoItem'
import { useState, useEffect } from 'react'

function App(props) {
  props.onSubmit
  const [text, setText] = useState("")
  const [todos, setTodos] = useState(() =>{
    const localValue = localStorage.getItem("Items")
    if (localValue == null) return []

    JSON.parse(localValue)
  })

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === "") return

    setTodos([...todos, { id: Date.now(), text: text.trim() }])
    setText("")
  }

  return (
    <>
      <h1 className="flex justify-center text-9xl font-semibold text-gray-300 p-4">todos</h1>


      <form className="flex justify-center p-8" onSubmit={handleSubmit}>
        <div className="relative w-[50%]">
          <input type="text" placeholder="Add todos..."
                 value={text}
                 onChange={(e) => setText(e.target.value)}
                 className="flex rounded-full p-7 pr-16 w-full h-14 inset-shadow-sm shadow"
                 />

          <button type="submit" aria-label="Add todo"
                  className="group absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer">
            <CirclePlus className="w-8 h-8 fill-teal-600 text-white group-hover:fill-teal-700" aria-hidden="true" />
          </button>
        </div>
      </form>

      {
        todos.map((todo) => (
          <TodoItem key={todo.id} text={todo.text}/>
        ))
      }
    </>
  )
}

export default App
