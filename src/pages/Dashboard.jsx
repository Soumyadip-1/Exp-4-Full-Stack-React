import { useContext, useState, useMemo } from "react";
import { AppContext } from "../context/AppContext";

const Dashboard = () => {
  const { tasks, dispatch, theme, toggleTheme } = useContext(AppContext);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        text: input,
        completed: false,
      },
    });

    setInput("");
  };

  const totalTasks = useMemo(() => tasks.length, [tasks]);

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  return (
    <div className={`container ${theme}`}>
      <h1>Dashboard - Task Manager</h1>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              onClick={() =>
                dispatch({ type: "TOGGLE_TASK", payload: task.id })
              }
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              {task.text}
            </span>

            <button
              onClick={() =>
                dispatch({ type: "DELETE_TASK", payload: task.id })
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3>Total Tasks: {totalTasks}</h3>
      <h3>Completed Tasks: {completedTasks}</h3>
    </div>
  );
};

export default Dashboard;