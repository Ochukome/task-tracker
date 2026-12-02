import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        priority: priority,
        due_date: dueDate,
      }),
    })
      .then((res) => res.json())
      .then((task) => {
        setTasks([task, ...tasks]);
        setTitle("");
        setPriority("medium");
        setDueDate("");
      });
  }

  function toggleDone(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: t.title,
        priority: t.priority,
        due_date: t.due_date,
        done: !t.done,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
      });
  }

  function saveEdit(t) {
    if (!editTitle.trim()) return;

    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        priority: t.priority,
        due_date: t.due_date,
        done: t.done,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
        setEditingId(null);
      });
  }

  function deleteTask(id) {
    fetch("/api/tasks/" + id, { method: "DELETE" }).then(() => {
      setTasks(tasks.filter((x) => x.id !== id));
    });
  }

  let shown = tasks;

  if (filter === "active") shown = tasks.filter((t) => !t.done);
  if (filter === "done") shown = tasks.filter((t) => t.done);

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div className="container">
      <h1 className="title">Task Tracker</h1>

      <form className="card task-form" onSubmit={addTask}>
        <input
          className="input input-task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
        />

        <select
          className="select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>

        <input
          className="input"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </form>

      <div className="filter-bar">
        <button
          onClick={() => setFilter("all")}
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("done")}
          className={`filter-btn ${filter === "done" ? "active" : ""}`}
        >
          Done
        </button>

        <span className="remaining">{remaining} left</span>
      </div>

      <table className="card task-table">
        <thead>
          <tr>
            <th>Done</th>
            <th>Task</th>
            <th>Priority</th>
            <th>Due</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {shown.map((t) => (
            <tr key={t.id}>
              <td>
                <input
                  type="checkbox"
                  checked={!!t.done}
                  onChange={() => toggleDone(t)}
                />
              </td>

              <td className={t.done ? "task-done" : ""}>
                {editingId === t.id ? (
                  <span className="edit-box">
                    <input
                      className="input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />

                    <button
                      className="btn btn-primary"
                      onClick={() => saveEdit(t)}
                    >
                      Save
                    </button>

                    <button
                      className="btn btn-secondary"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </span>
                ) : (
                  t.title
                )}
              </td>

              <td>
                <span className={`badge badge-${t.priority}`}>
                  {t.priority}
                </span>
              </td>

              <td className="due-date">{t.due_date || "—"}</td>

              <td>
                <div className="actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditingId(t.id);
                      setEditTitle(t.title);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-delete"
                    onClick={() => deleteTask(t.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}