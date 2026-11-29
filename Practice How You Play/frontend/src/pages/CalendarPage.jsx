
import { useState } from "react";

function CalendarPage() {

  // Keep track of the month being displayed
  const [currentDate, setCurrentDate] = useState(
    new Date(2026, 10, 1)
  );

  // Load saved tasks
  const [tasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch {
      return [];
    }
  });

  // Sample athletic events
  const events = [
    {
      id: 1,
      title: "Track Practice",
      date: "2026-11-30",
      time: "3:30 PM",
      type: "Practice"
    },
    {
      id: 2,
      title: "Indoor Track Meet",
      date: "2026-12-05",
      time: "9:00 AM",
      type: "Competition"
    }
  ];

  // Get the year and month currently displayed
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Find the first day of the month
  const firstDay = new Date(year, month, 1);

  // Find the last day of the month
  const lastDay = new Date(year, month + 1, 0);

  // Adjust the starting day so Monday is first
  const startingDay = (firstDay.getDay() + 6) % 7;

  // Find the total number of days in the month
  const totalDays = lastDay.getDate();

  // Create the calendar days
  const calendarDays = [];

  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    calendarDays.push(day);
  }

  // Move to the previous month
  function previousMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  // Move to the next month
  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  // Convert a task due date into a calendar date
  function getTaskDate(dueDate) {
    if (!dueDate || dueDate === "No due date") {
      return null;
    }

    let parsedDate;

    if (/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
      const [taskYear, taskMonth, taskDay] = dueDate.split("-").map(Number);
      parsedDate = new Date(taskYear, taskMonth - 1, taskDay);
    } else {
      parsedDate = new Date(`${dueDate}, ${year}`);
    }

    if (Number.isNaN(parsedDate.getTime())) {
      return null;
    }

    return parsedDate;
  }

  // Find tasks and events for a particular day
  function getDayItems(day) {
    const items = [];

    tasks.forEach((task) => {
      const taskDate = getTaskDate(task.dueDate);

      if (
        taskDate &&
        taskDate.getFullYear() === year &&
        taskDate.getMonth() === month &&
        taskDate.getDate() === day
      ) {
        items.push({
          id: `task-${task.id}`,
          title: task.title,
          category: "School"
        });
      }
    });

    events.forEach((athleticEvent) => {
      const [eventYear, eventMonth, eventDay] =
        athleticEvent.date.split("-").map(Number);

      if (
        eventYear === year &&
        eventMonth - 1 === month &&
        eventDay === day
      ) {
        items.push({
          id: `event-${athleticEvent.id}`,
          title: athleticEvent.title,
          category: "Athletics"
        });
      }
    });

    return items;
  }

  return (
    <div className="calendar-page">

      <div className="calendar-header">
        <div>
          <h1>My Calendar</h1>
          <p>Keep track of your academic and athletic schedule.</p>
        </div>

        <div className="calendar-controls">
          <button onClick={previousMonth}>
            &#8592;
          </button>

          <h2>
            {currentDate.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric"
            })}
          </h2>

          <button onClick={nextMonth}>
            &#8594;
          </button>
        </div>
      </div>

      <div className="calendar-grid">

        {["Monday", "Tuesday", "Wednesday", "Thursday",
          "Friday", "Saturday", "Sunday"].map((day) => (
          <div className="calendar-weekday" key={day}>
            {day}
          </div>
        ))}

        {calendarDays.map((day, index) => (
          <div className="calendar-day" key={index}>

            {day && (
              <>
                <span className="day-number">{day}</span>

                <div className="calendar-items">
                  {getDayItems(day).map((item) => (
                    <div
                      key={item.id}
                      className={`calendar-event ${
                        item.category === "School"
                          ? "school-event"
                          : "athletic-event"
                      }`}
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              </>
            )}

          </div>
        ))}

      </div>

      <div className="calendar-legend">
        <span className="legend-school">School</span>
        <span className="legend-athletics">Athletics</span>
      </div>

    </div>
  );
}

export default CalendarPage;
