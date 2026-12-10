
import { useState } from "react";
import tasks from "./task";
import "./App.css";

function TaskCard({ task, completed, toggleTask }) {
  return (
    <div className={completed ? "task-card completed" : "task-card"}>

      <h2>{task.title}</h2>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {completed ? "Completed" : "Pending"}
      </p>

      <button onClick={() => toggleTask(task.id)}>
        {completed ? "Undo" : "Complete"}
      </button>

    </div>
  );
}

function App() {

  const [completedTasks, setCompletedTasks] = useState(
    tasks
      .filter((task) => task.status === "Completed")
      .map((task) => task.id)
  );

  function toggleTask(id) {

    if (completedTasks.includes(id)) {

      setCompletedTasks(
        completedTasks.filter((taskId) => taskId !== id)
      );

    } else {

      setCompletedTasks(
        [...completedTasks, id]
      );

    }
  }

  const pendingCount = tasks.length - completedTasks.length;

  return (
    <div className="app">

      <h1>Task Manager</h1>

      <h2>
        Pending Tasks: {pendingCount}
      </h2>

      {pendingCount === 0 && (
        <h2 className="success">
          🎉 All tasks completed!
        </h2>
      )}

      <div className="tasks-container">

        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            completed={completedTasks.includes(task.id)}
            toggleTask={toggleTask}
          />
        ))}

      </div>

    </div>
  );
}

export default App;