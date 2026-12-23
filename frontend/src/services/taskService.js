
import { apiRequest } from "./api";

// Get all tasks
export function getTasks() {
  return apiRequest("/tasks");
}

// Create a task
export function createTask(taskData) {
  return apiRequest("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData),
  });
}

// Update task information or status
export function updateTask(id, taskData) {
  return apiRequest(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(taskData),
  });
}

// Update task status
export function updateTaskStatus(id, status) {
  return updateTask(id, { status });
}

// Delete a task
export function deleteTask(id) {
  return apiRequest(`/tasks/${id}`, {
    method: "DELETE",
  });
}
