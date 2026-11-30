import { useEffect, useState } from "react";

const STORAGE_KEY = "react-practice-todos";

export default function Solution() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos([
      ...todos,
      { id: crypto.randomUUID(), text: trimmed, done: false },
    ]);
    setText("");
  }

  function toggle(id) {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function remove(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.done).length;
  const visible = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  return (
    <div>
      <p className="muted">{remaining} left</p>
      <form className="row" onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New todo"
        />
        <button type="submit">Add</button>
      </form>
      <div className="row">
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? undefined : "secondary"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="todo-list">
        {visible.map((t) => (
          <li key={t.id}>
            <label className={t.done ? "done" : undefined}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
              />
              {t.text}
            </label>
            <button
              type="button"
              className="secondary"
              style={{ marginLeft: 8 }}
              onClick={() => remove(t.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
