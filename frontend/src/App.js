import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    setTitle("");
    fetchTasks();
  };

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "500px", margin: "40px auto" }}>
      <h2>Full-Stack Task Manager (React + Flask + MySQL)</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>Add</button>
      </form>
      <ul style={{ marginTop: "20px" }}>
        {tasks.map((t) => (
          <li key={t.id} style={{ padding: "6px 0" }}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
