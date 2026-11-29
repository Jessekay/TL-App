import TodoItem from "./ToDoItem"

export default function Todolist({ todos, toggleToDo, deleteToDo }) {
  return (
    <ul className="list">
      {todos.length === 0 && (
        <p className="text-center text-gray-400 mt-4">No Todos</p>
      )}
      {todos.map(todo => (
        <TodoItem
          {...todo}
          key={todo.id}
          toggleToDo={toggleToDo}
          deleteToDo={deleteToDo}
        />
      ))}
    </ul>
  )
}