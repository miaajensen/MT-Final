import { useState } from "react";

function TaskCard({ task, onToggle, onDelete, onUpdate }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editCategory, setEditCategory] = useState(task.category);
  const [editDueDate, setEditDueDate] = useState(
    /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "")
      ? task.dueDate
      : ""
  );

  function saveChanges(event) {
    event.preventDefault();

    if (!editTitle.trim()) {
      return;
    }

    onUpdate(task.id, {
      title: editTitle.trim(),
      category: editCategory,
      dueDate: editDueDate
    });

    setIsEditing(false);
  }

  function cancelEditing() {
    setEditTitle(task.title);
    setEditCategory(task.category);
    setEditDueDate(
      /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "")
        ? task.dueDate
        : ""
    );
    setIsEditing(false);
  }

    
function getCountdown() {
    if (!task.dueDate) return "No due date";

    let due;

    if (/^\d{4}-\d{2}-\d{2}$/.test(task.dueDate)) {
      const [year, month, day] = task.dueDate.split("-").map(Number);
      due = new Date(year, month - 1, day);
    } else {
      due = new Date(`${task.dueDate}, ${new Date().getFullYear()}`);
    }

    if (Number.isNaN(due.getTime())) {
      return "Date unavailable";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const daysLeft = Math.round(
      (due - today) / (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) {
      return `Overdue by ${Math.abs(daysLeft)} day(s)`;
    }

    if (daysLeft === 0) return "Due today!";
    if (daysLeft === 1) return "Due tomorrow!";

    return `Due in ${daysLeft} days`;
  }


  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>

      {isEditing ? (

        <form onSubmit={saveChanges} className="edit-task-form">

          <input
            type="text"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            required
            aria-label="Task title"
          />

          <select
            value={editCategory}
            onChange={(event) => setEditCategory(event.target.value)}
          >
            <option value="School">School</option>
            <option value="Athletics">Athletics</option>
            <option value="Personal">Personal</option>
          </select>

          <input
            type="date"
            value={editDueDate}
            onChange={(event) => setEditDueDate(event.target.value)}
            aria-label="Due date"
          />

          <button type="submit">Save</button>
          <button type="button" onClick={cancelEditing}>
            Cancel
          </button>

        </form>

      ) : (

        <>
          <div className="task-info">

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              aria-label={`Complete ${task.title}`}
            />

            <div>
              <h3>{task.title}</h3>
              <p>{task.category}</p>

              <span>
                Due: {task.dueDate || "No due date"}
              </span>

              <p className="task-countdown">
                {task.completed ? "Completed!" : getCountdown()}
              </p>
            </div>

          </div>

          <div className="task-actions">

            <button
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>

          </div>
        </>

      )}

    </div>
  );
}


export default TaskCard;
