import { CirclePlus } from 'lucide-react'
import Todolist from '../components/Todolist'
import { useState, useEffect } from 'react'

function App() {
  const [text, setText] = useState("")
  const [todos, setTodos] = useState(() => {
    const localValue = localStorage.getItem("Items")
    if (localValue == null) return []
    return JSON.parse(localValue)
  })

  useEffect(() => {
    localStorage.setItem("Items", JSON.stringify(todos))
  }, [todos])

  function addTodo(title) {
    setTodos(currentTodos => [
      ...currentTodos,
      { id: crypto.randomUUID(), title, completed: false },
    ])
  }

  function toggleToDo(id, completed) {
    setTodos(currentTodos =>
      currentTodos.map(todo => {
        if (todo.id === id) {
          return { ...todo, completed }
        }
        return todo
      })
    )
  }

  function deleteToDo(id) {
    setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === "") return

    addTodo(text.trim())
    setText("")
  }

  return (
    <>
      <h1 className="flex justify-center text-9xl font-semibold text-gray-300 p-4">todos</h1>

      <form className="flex justify-center p-8" onSubmit={handleSubmit}>
        <div className="relative w-[50%]">
          <input
            type="text"
            placeholder="Add todos..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex rounded-full p-7 pr-16 w-full h-14 inset-shadow-sm shadow"
          />

          <button
            type="submit"
            aria-label="Add todo"
            className="group absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <CirclePlus className="w-8 h-8 fill-teal-600 text-white group-hover:fill-teal-700" aria-hidden="true" />
          </button>
        </div>
      </form>

      <Todolist todos={todos} toggleToDo={toggleToDo} deleteToDo={deleteToDo} />
    </>
  )
}

export default App