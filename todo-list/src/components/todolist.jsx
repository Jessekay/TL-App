import TodoItem from "./ToDoItem"

export default function Todolist({todos, toggleToDo, deleteTodo}) {
  return (
    <ul className="list">
      {todos.length === 0}
      {todos.map(todo => {
        return (
          <TodoItem
            {...todo}
            key={todo.id}
            toggleToDo={toggleToDo}
            deleteTodo={deleteTodo}
          />
        )
      })}
    </ul>
  )
}