import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)

  function startEditing() {
    setDraft(todo.title)
    setEditing(true)
  }

  // Save unless the person pressed Escape or emptied the text.
  function save() {
    if (!editing) return
    setEditing(false)
    const title = draft.trim()
    if (!title || title === todo.title) {
      setDraft(todo.title)
      return
    }
    onEdit(todo, title)
  }

  function cancel() {
    setEditing(false)
    setDraft(todo.title)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') save()
    if (e.key === 'Escape') cancel()
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
          aria-label={`Edit ${todo.title}`}
          className="flex-1 rounded border border-indigo-500 px-2 py-1 text-slate-800 focus:outline-none"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          title="Double-click to edit"
          className={`flex-1 cursor-text ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}
        >
          {todo.title}
        </span>
      )}
      {!editing && (
        <button
          onClick={startEditing}
          className="text-sm text-slate-400 hover:text-indigo-600"
          aria-label={`Edit ${todo.title}`}
        >
          Edit
        </button>
      )}
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
