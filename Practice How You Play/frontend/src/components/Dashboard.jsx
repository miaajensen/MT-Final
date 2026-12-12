import { useState } from "react";

import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import EventCard from "./EventCard";

function Dashboard() {

  const {
    tasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask
  } = useTasks();

  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState("School");
  const [newDueDate, setNewDueDate] = useState("");

  function handleAddTask(event) {
    event.preventDefault();

    if (!newTask.trim()) return;

    addTask({
      title: newTask.trim(),
      category: newCategory,
      dueDate: newDueDate
    });

    setNewTask("");
    setNewCategory("School");
    setNewDueDate("");
  }

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const upcomingTasks = tasks
    .filter((task) => !task.completed)
    .slice(0, 5);

  return (
    <div className="dashboard">

      <section className="dashboard-section">

        <h2>My Tasks</h2>

        <form onSubmit={handleAddTask} className="task-form">

          <input
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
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

        <p>
          {completedCount} of {tasks.length} tasks completed
        </p>

        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        ))}

      </section>

      <section className="dashboard-section">

        <h2>Upcoming Tasks</h2>

        {upcomingTasks.length === 0 ? (
          <p>You are all caught up!</p>
        ) : (
          upcomingTasks.map((task) => (
            <div className="upcoming-task" key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.category}</p>
              <span>{task.dueDate || "No due date"}</span>
            </div>
          ))
        )}

        <h2>Upcoming Athletic Events</h2>

        <EventCard
          title="Track Practice"
          date="December 14, 2026"
          time="3:30 PM"
          type="Practice"
        />

        <EventCard
          title="Indoor Track Meet"
          date="December 19, 2026"
          time="9:00 AM"
          type="Competition"
        />

      </section>

    </div>
  );
}

export default Dashboard;
