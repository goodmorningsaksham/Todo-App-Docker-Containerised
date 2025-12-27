import { useMemo, useState } from 'react'
import './App.css'

type Todo = {
  id: number
  text: string
  done: boolean
}

type Filter = 'all' | 'active' | 'done'

const seedTodos: Todo[] = [
  { id: 1, text: 'Sketch the day’s plan', done: true },
  { id: 2, text: 'Finish UI polish for todos', done: false },
  { id: 3, text: 'Walk outside for 10 minutes', done: false },
]

function App() {
  const [todos, setTodos] = useState<Todo[]>(seedTodos)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.done)
      case 'done':
        return todos.filter((todo) => todo.done)
      default:
        return todos
    }
  }, [todos, filter])

  const remaining = todos.filter((t) => !t.done).length

  const handleAdd = () => {
    const text = draft.trim()
    if (!text) return
    const next: Todo = {
      id: Date.now(),
      text,
      done: false,
    }
    setTodos((prev) => [next, ...prev])
    setDraft('')
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearDone = () => {
    setTodos((prev) => prev.filter((todo) => !todo.done))
  }

  return (
    <div className="page">
      <div className="background-veil" />
      <header className="hero">
        <div>
          <p className="eyebrow">Today</p>
          <h1 className="title">A calm, earthy todo list</h1>
          <p className="subtitle">
            Organize the small things with a soft palette and focused layout.
          </p>
        </div>
        <div className="pill">
          <span className="dot" />
          <span>{remaining} task{remaining === 1 ? '' : 's'} left</span>
        </div>
      </header>

      <main className="shell">
        <section className="panel">
          <div className="input-row">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="Add a gentle reminder..."
              aria-label="Add todo"
            />
            <button className="primary" onClick={handleAdd}>
              Add
            </button>
          </div>

          <div className="filters">
            {(['all', 'active', 'done'] as Filter[]).map((key) => (
              <button
                key={key}
                className={filter === key ? 'chip active' : 'chip'}
                onClick={() => setFilter(key)}
              >
                {key === 'all' ? 'All' : key === 'active' ? 'Active' : 'Done'}
              </button>
            ))}
            <div className="spacer" />
            <button className="ghost" onClick={clearDone}>
              Clear done
            </button>
          </div>

          <div className="list" role="list">
            {filteredTodos.length === 0 && (
              <div className="empty">
                <span className="dot muted" />
                <p>No todos here. Add one to get moving.</p>
              </div>
            )}

            {filteredTodos.map((todo) => (
              <article key={todo.id} className="item" role="listitem">
                <label className="item-left">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className={todo.done ? 'text done' : 'text'}>
                    {todo.text}
                  </span>
                </label>
                <button
                  className="icon-button"
                  aria-label="Delete todo"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✕
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
