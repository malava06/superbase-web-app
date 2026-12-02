import { useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import TodoItem from '../components/TodoItem.jsx'
import { useUser } from '../lib/auth.jsx'
import { listTodos, addTodo, updateTodo, deleteTodo } from '../lib/todos.js'

export default function TodosPage() {
  const user = useUser()
  const [todos, setTodos] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [error, setError] = useState('')

  // Load the list again whenever the signed-in person changes, so nobody
  // ever sees another person's todos.
  useEffect(() => {
    if (!user) return
    let cancelled = false
    listTodos()
      .then((list) => {
        if (!cancelled) setTodos(list)
      })
      .catch(() => {
        if (!cancelled) setError("We couldn't load your todos. Refresh the page to try again.")
      })
    return () => {
      cancelled = true
    }
  }, [user])

  async function handleAdd(e) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setError('')
    try {
      const todo = await addTodo(title)
      setTodos((prev) => [...prev, todo])
      setNewTitle('')
    } catch {
      setError("We couldn't add that todo. Please try again.")
    }
  }

  async function handleToggle(todo) {
    setError('')
    try {
      const updated = await updateTodo(todo.id, { done: !todo.done })
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)))
    } catch {
      setError("We couldn't change that todo. Please try again.")
    }
  }

  async function handleEdit(todo, title) {
    setError('')
    try {
      const updated = await updateTodo(todo.id, { title })
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)))
    } catch {
      setError("We couldn't save that change. Please try again.")
    }
  }

  async function handleDelete(todo) {
    setError('')
    try {
      await deleteTodo(todo.id)
      setTodos((prev) => prev.filter((t) => t.id !== todo.id))
    } catch {
      setError("We couldn't delete that todo. Please try again.")
    }
  }

  const left = todos.filter((t) => !t.done).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        <Header />

        <h1 className="mb-6 text-3xl font-bold text-slate-900">My Todos</h1>

        <form onSubmit={handleAdd} className="mb-4 flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="What needs doing?"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
          <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
            Add
          </button>
        </form>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}

        {todos.length === 0 ? (
          <p className="rounded-lg bg-white px-4 py-8 text-center text-slate-500">
            Nothing to do yet. Add your first todo above.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-lg bg-white shadow-sm">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="mt-3 text-sm text-slate-500">
            {left} {left === 1 ? 'thing' : 'things'} left to do
          </p>
        )}
      </div>
    </main>
  )
}
