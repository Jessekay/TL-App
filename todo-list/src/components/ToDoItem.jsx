import { Trash } from "lucide-react"

function TodoItem({text}) {
  return (
    <div className="flex items-center justify-between w-[50%] mx-auto py-3 border-b border-gray-200">
      <div className="flex items-center gap-4">
        <input type="checkbox" className="w-4 h-4" />
        <span className="text-xl text-gray-600">{text}</span>
      </div>

      <button type="button" aria-label="Delete todo"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer">
        <Trash className="w-5 h-5 text-red-500 fill-red-500" aria-hidden="true" />
      </button>
    </div>
  )
}

export default TodoItem