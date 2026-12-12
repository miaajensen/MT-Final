import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {

  // Load saved tasks when the application starts
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Unable to load tasks:", error);
      return [];
    }
  });

  // Save tasks whenever the task list changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a task
  function addTask(taskDetails) {
    const newTask = {
      id: crypto.randomUUID(),
      ...taskDetails,
      completed: false
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  // Edit an existing task
  function updateTask(id, updatedDetails) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, ...updatedDetails }
          : task
      )
    );
  }

  // Complete or uncomplete a task
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete a task
  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        toggleTask,
        deleteTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook for accessing task information
export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }

  return context;
}
