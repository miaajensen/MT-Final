import { useState } from "react";

import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";

function TasksPage() {

  const {
    tasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask
  } = useTasks();

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("School");
  const [newDueDate, setNewDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  function handleSubmit(event) {
    event.preventDefault();

    if (!newTitle.trim()) return;

    addTask({
      title: newTitle.trim(),
      category: newCategory,
      dueDate: newDueDate,
    });

    setNewTitle("");
    setNewCategory("School");
    setNewDueDate("");
  }

  const filteredTasks = tasks.filter((task) => {
    return filter === "All" || task.category === filter;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  return (
    <div className="tasks-page">

      <h1>My Tasks</h1>

      <p>Stay organized and keep up with your responsibilities.</p>

      <section className="task-progress">
        <h2>Task Progress</h2>

        <p>
          {completedCount} of {tasks.length} tasks completed
        </p>

        <progress value={progress} max="100" />

        <strong>{progress}% complete</strong>
      </section>

      <section className="task-management">

        <h2>Add a New Task</h2>

        <form onSubmit={handleSubmit} className="task-form">

          <input
            type="text"
            placeholder="Enter a task..."
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            required
          />

          <select
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
          >
            <option value="School">School</option>
            <option value="Athletics">Athletics</option>
            <option value="Personal">Personal</option>
          </select>

          <input
            type="date"
            value={newDueDate}
            onChange={(event) => setNewDueDate(event.target.value)}
          />

          <button type="submit">Add Task</button>

        </form>

      </section>

      <section className="task-list">

        <div className="task-list-header">

          <h2>All Tasks</h2>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter tasks"
          >
            <option value="All">All Tasks</option>
            <option value="School">School</option>
            <option value="Athletics">Athletics</option>
            <option value="Personal">Personal</option>
          </select>

        </div>

        {filteredTasks.length === 0 ? (
          <p>No tasks found. Add a task to get started!</p>
        ) : (

          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ))

        )}

      </section>

    </div>
  );
}

export default TasksPage;
