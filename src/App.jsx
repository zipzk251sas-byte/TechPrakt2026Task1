import { useState } from 'react'
import './App.css'

export default function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Виконати практичну роботу',
      completed: false,
    },
  ])

  const [taskTitle, setTaskTitle] = useState('')

  const addTask = (event) => {
    event.preventDefault()

    if (!taskTitle.trim()) {
      return
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      completed: false,
    }

    setTasks([newTask, ...tasks])
    setTaskTitle('')
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  return (
    <div className="app">
      <h1>Трекер завдань</h1>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Введіть завдання"
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
        />

        <button type="submit">
          Додати
        </button>
      </form>

      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.completed ? 'completed' : ''}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  )
}
