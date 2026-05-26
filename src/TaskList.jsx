import { useState } from "react"

export default function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Task 1", status: "done" },
    { id: 2, name: "Task 2", status: "not done" },
    { id: 3, name: "Task 3", status: "done" },
  ])

  function toggleStatus(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, status: task.status === "done" ? "not done" : "done" }
        : task
    ))
  }

  return (
    <div>
      <h2>Employee Tasks</h2>
      {tasks.map(task => (
        <div key={task.id}>
          <span>{task.name}</span>
          <span>{task.status}</span>
          <button onClick={() => toggleStatus(task.id)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  )
}
