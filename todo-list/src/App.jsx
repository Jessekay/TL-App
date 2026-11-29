import { CirclePlus } from 'lucide-react'


function App() {
  return (
    <>
      <h1 className="flex justify-center text-9xl font-semibold text-gray-300 p-4">todos</h1>


      <form className="flex justify-center p-8" onSubmit={(e) => e.preventDefault()}>
        <div className="relative w-[50%]">
          <input type="text" placeholder="Add todos..."
                 className="flex rounded-full p-7 pr-16 w-full h-14 inset-shadow-sm shadow"
                 />

          <button type="submit" aria-label="Add todo"
                  className="group absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer">
            <CirclePlus className="w-8 h-8 fill-teal-600 text-white group-hover:fill-teal-700" aria-hidden="true" />
          </button>
        </div>
      </form>
      
    </>
  )
}

export default App
