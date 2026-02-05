// Task list with add/remove functionality
import { useReducer, useState } from "react";
import { taskReducer } from "../reducers/taskReducer";
import { useTheme } from "../context/ThemeContext";
import styles from "./TaskManager.module.css";

function TaskManager() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [input, setInput] = useState("");
  const { theme } = useTheme();

  const handleAdd = () => {
    if (input.trim()) {
      dispatch({ type: "add", payload: input });
      setInput("");
    }
  };

  return (
    <div
      className={`${styles.container} ${theme === "light" ? styles.light : styles.dark}`}
    >
      <h2>Tasks</h2>
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.text}</span>
            <button
              onClick={() => dispatch({ type: "remove", payload: task.id })}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
