import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api"; 

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("All");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle add or update task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;
              
    try {
      if (editId) {
        // Update task
        const res = await fetch(`${API_URL}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: task }),
        });
        const updatedTask = await res.json();
        setTasks(tasks.map((t) => (t._id === editId ? updatedTask : t)));
        setEditId(null);
      } else {
        // Create task
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: task }),
        });
        const newTask = await res.json();
        setTasks([...tasks, newTask]);
      }
      setTask("");
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const editTask = (id, title) => {
    setTask(title);
    setEditId(id);
  };

  const markDone = async (id) => {
    try {
      const taskToUpdate = tasks.find((t) => t._id === id);
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true }),
      });
      const updatedTask = await res.json();
      setTasks(tasks.map((t) => (t._id === id ? updatedTask : t)));
    } catch (error) {
      console.error("Error marking task done:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const filteredTasks = tasks.filter((t) =>
    filter === "All" ? true : filter === "Pending" ? !t.completed : t.completed
  );

  return (
    <div className="container">
      <h2 className="app-title">To-Do App</h2>

      <div className="filter-buttons">
        {["All", "Pending", "Done"].map((tab) => (
          <button
            key={tab}
            className={`btn filter-btn ${filter === tab ? "active" : ""}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          className="task-input"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          autoFocus
        />
        <button
          type="submit"
          className={`btn add-btn ${editId ? "update-btn" : ""}`}
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks available</p>
        ) : (
          filteredTasks.map((t) => (
            <li
              key={t._id}
              className={`task-item ${t.completed ? "done-task" : "pending-task"}`}
            >
              <span className="task-text">{t.title}</span>
              <div className="task-actions">
                {!t.completed && (
                  <button className="btn done-btn" onClick={() => markDone(t._id)}>
                    Done
                  </button>
                )}
                <button
                  className="btn edit-btn"
                  onClick={() => editTask(t._id, t.title)}
                >
                  Edit
                </button>
                <button
                  className="btn delete-btn"
                  onClick={() => deleteTask(t._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
