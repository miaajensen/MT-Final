function getCountdown(dueDate) {
  // Tasks without a due date don't need a countdown
  if (!dueDate || dueDate === "No due date") {
    return "No due date";
  }

  const today = new Date();
  let due;

  // Date-picker values look like 2026-11-30
  if (/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
    const [year, month, day] = dueDate.split("-").map(Number);
    due = new Date(year, month - 1, day);
  } else {
    // Older sample tasks may look like November 27
    due = new Date(`${dueDate}, ${today.getFullYear()}`);
  }

  // Make sure both dates are compared at midnight
  if (Number.isNaN(due.getTime())) {
    return "Date unavailable";
  }

  const todayNumber = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const dueNumber = Date.UTC(
    due.getFullYear(),
    due.getMonth(),
    due.getDate()
  );

  const daysLeft = Math.round(
    (dueNumber - todayNumber) / (1000 * 60 * 60 * 24)
  );

  if (daysLeft < 0) {
    return `Overdue by ${Math.abs(daysLeft)} day(s)`;
  }

  if (daysLeft === 0) {
    return "Due today!";
  }

  if (daysLeft === 1) {
    return "Due tomorrow!";
  }

  return `Due in ${daysLeft} days`;
}

function TaskCard({ task, onToggle, onDelete }) {
  const countdown = getCountdown(task.dueDate);

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-info">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <div>
          <h3>{task.title}</h3>
          <p>{task.category}</p>
          <span>Due: {task.dueDate}</span>

          <p className="task-countdown">
            {task.completed ? "Completed!" : countdown}
          </p>
        </div>
      </div>

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}

export default TaskCard;