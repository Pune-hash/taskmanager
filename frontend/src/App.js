import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:8080/api/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post("http://localhost:8080/api/tasks", {
      title,
      description: "",
      completed: false,
    });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:8080/api/tasks/${id}`);
    fetchTasks();
  };

  return (
      <div style={{ padding: "20px" }}>
        <h2>Task Manager</h2>

        <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTask}>Add</button>

        <ul>
          {tasks.map((task) => (
              <li key={task.id}>
                {task.title}
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </li>
          ))}
        </ul>
      </div>
  );
}

export default App;