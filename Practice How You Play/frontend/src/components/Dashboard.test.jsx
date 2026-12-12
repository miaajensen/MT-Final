import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Dashboard from "./Dashboard";
import { TaskProvider } from "../context/TaskContext";

describe("Dashboard", () => {
  beforeEach(() => {
    localStorage.clear();

    vi.stubGlobal("crypto", {
      randomUUID: () => "test-task-1",
    });
  });

  it("allows a user to add a new task", () => {
    render(
      <TaskProvider>
        <Dashboard />
      </TaskProvider>
    );

    // Find the task input and enter a task
    const taskInput = screen.getByPlaceholderText("Enter a task...");

    fireEvent.change(taskInput, {
      target: { value: "Study for Biology Exam" },
    });

    // Submit the form
    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    // Check that the task appears on the dashboard
    expect(
      screen.getAllByRole("heading", { name: "Study for Biology Exam" })
    ).toHaveLength(2);

    // Check that the task appears in localStorage
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    expect(savedTasks).toHaveLength(1);
    expect(savedTasks[0].title).toBe("Study for Biology Exam");
    expect(savedTasks[0].category).toBe("School");
    expect(savedTasks[0].completed).toBe(false);
  });

    it("allows a user to mark a task as completed", () => {
    render(
      <TaskProvider>
        <Dashboard />
      </TaskProvider>
    );

    // Add a task
    const taskInput = screen.getByPlaceholderText("Enter a task...");
    fireEvent.change(taskInput, {
      target: { value: "Complete Programming Assignment" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    // Mark the task as completed
    const checkbox = screen.getByLabelText(
      "Complete Complete Programming Assignment"
    );

    fireEvent.click(checkbox);

    // Check that the task is completed
    expect(checkbox).toBeChecked();

    // Check that localStorage was updated
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    expect(savedTasks[0].completed).toBe(true);
  });

  it("allows a user to delete a task", () => {
  render(
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );

    // Add a task
    const taskInput = screen.getByPlaceholderText("Enter a task...");
    fireEvent.change(taskInput, {
        target: { value: "Finish Data Structures" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    // Delete the task
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    // Confirm the task is no longer displayed
    expect(
        screen.queryByRole("heading", { name: "Finish Data Structures" })
    ).not.toBeInTheDocument();

    // Confirm localStorage was updated
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    expect(savedTasks).toHaveLength(0);
    });

        it("allows a user to edit a task", () => {
    render(
        <TaskProvider>
        <Dashboard />
        </TaskProvider>
    );

    // Add a task
    const taskInput = screen.getByPlaceholderText("Enter a task...");
    fireEvent.change(taskInput, {
        target: { value: "Study for Math Exam" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    // Open the edit form
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));

    // Change the task title
    const editInput = screen.getByDisplayValue("Study for Math Exam");

    fireEvent.change(editInput, {
        target: { value: "Study for Final Math Exam" },
    });

    // Save the changes
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    // Verify the updated task appears
    expect(
        screen.getAllByRole("heading", {
        name: "Study for Final Math Exam",
        })
    ).toHaveLength(2);

    // Verify localStorage contains the updated title
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    expect(savedTasks[0].title).toBe("Study for Final Math Exam");
  });
});
