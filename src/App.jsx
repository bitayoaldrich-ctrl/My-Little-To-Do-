import { useState } from 'react'
import {
  Plus,
  Trash2,
  Check,
  ListTodo,
  Heart,
  Sparkles,
  ClipboardList
} from 'lucide-react'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    if (!input.trim()) return

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input.trim(),
        done: false
      }
    ])

    setInput('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, done: !task.done }
        : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const completed = tasks.filter(task => task.done).length
  const pending = tasks.length - completed

  return (
    <div className="min-h-screen bg-[#FFF9FC] px-4 py-8 sm:px-8">

      <header className="mx-auto max-w-4xl flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold text-[#66516F]">
          ♡ My Little To-Do
        </h1>
        <Sparkles className="text-[#C7A5E8]" size={28} />
      </header>

      <main className="mx-auto max-w-3xl">

        <section className="bg-[#F8C8DC] rounded-3xl p-7 sm:p-10 mb-7 shadow-sm">
          <p className="text-[#66516F] text-sm mb-2">
            ✿ Welcome to your little planner!
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#66516F] mb-3">
            Hello, lovely! ♡
          </h2>

          <p className="text-[#66516F]">
            A simple and organized space to manage your daily tasks,
            track your progress, and stay productive.
          </p>
        </section>

        <section className="grid grid-cols-3 gap-3 mb-7">

          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <ListTodo className="mx-auto mb-2 text-[#B58ACF]" />
            <p className="text-2xl font-bold">{tasks.length}</p>
            <p className="text-xs text-gray-500">Total Tasks</p>
          </div>

          <div className="bg-[#CDEAC0] rounded-2xl p-4 text-center">
            <Check className="mx-auto mb-2 text-[#527C4A]" />
            <p className="text-2xl font-bold">{completed}</p>
            <p className="text-xs text-gray-600">Completed</p>
          </div>

          <div className="bg-[#DCC6F2] rounded-2xl p-4 text-center">
            <ClipboardList className="mx-auto mb-2 text-[#66516F]" />
            <p className="text-2xl font-bold">{pending}</p>
            <p className="text-xs text-gray-600">Pending</p>
          </div>

        </section>

        <section className="bg-white rounded-3xl p-6 shadow-sm mb-7">

          <h3 className="text-xl font-bold text-[#66516F] mb-5">
            My Tasks ♡
          </h3>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="What do you need to do?"
              className="flex-1 rounded-xl border border-[#E8D8E8] px-4 py-3 outline-none focus:ring-2 focus:ring-[#DCC6F2]"
            />

            <button
              onClick={addTask}
              className="bg-[#CDEAC0] text-[#45633D] px-6 py-3 rounded-xl font-semibold hover:opacity-80"
            >
              <span className="flex items-center justify-center gap-2">
                <Plus size={18} /> Add Task
              </span>
            </button>

          </div>

          {tasks.length === 0 ? (

            <div className="text-center py-10 text-gray-400">
              <Heart className="mx-auto mb-3 text-[#F8C8DC]" size={35} />
              <p>No tasks yet. Add something lovely!</p>
            </div>

          ) : (

            <div className="space-y-3">

              {tasks.map(task => (

                <div
                  key={task.id}
                  className={`flex items-center justify-between gap-3 p-4 rounded-xl ${
                    task.done ? 'bg-[#EAF5E5]' : 'bg-[#FFF1F7]'
                  }`}
                >

                  <div className="flex items-center gap-3 min-w-0">

                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center ${
                        task.done
                          ? 'bg-[#A8D69A] border-[#A8D69A] text-white'
                          : 'border-[#C7A5E8]'
                      }`}
                      aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
                    >
                      {task.done && <Check size={15} />}
                    </button>

                    <span className={`break-words ${
                      task.done
                        ? 'line-through text-gray-400'
                        : 'text-[#66516F]'
                    }`}>
                      {task.text}
                    </span>

                  </div>

                  <div className="flex items-center gap-2 shrink-0">

                    <span className={`text-xs ${
                      task.done ? 'text-green-700' : 'text-purple-600'
                    }`}>
                      {task.done ? 'Done' : 'Not Done'}
                    </span>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-[#D98DAA] p-2"
                      aria-label="Delete task"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

        <section className="bg-[#DCC6F2] rounded-3xl p-6 mb-8">

          <h3 className="text-xl font-bold text-[#66516F] mb-4">
            How to Use ♡
          </h3>

          <div className="space-y-3 text-sm text-[#66516F]">

            <p><b>1. Add a Task:</b> Type your task in the input box and tap Add Task.</p>

            <p><b>2. Mark as Done:</b> Tap the circle beside your task to complete it.</p>

            <p><b>3. Mark as Not Done:</b> Tap the circle again to undo completion.</p>

            <p><b>4. Delete a Task:</b> Tap the trash icon to remove a task.</p>

          </div>

        </section>

      </main>

      <footer className="text-center text-sm text-[#9B83A5]">
        Made with ♡ and pastel colors.
        <p className="mt-1">Make every little task count!</p>
      </footer>

    </div>
  )
}
