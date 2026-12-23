
import { apiRequest } from "./api";

// Get all projects
export function getProjects() {
  return apiRequest("/projects");
}

// Create a project
export function createProject(projectData) {
  return apiRequest("/projects", {
    method: "POST",
    body: JSON.stringify(projectData),
  });
}

// Edit a project
export function updateProject(id, projectData) {
  return apiRequest(`/projects/${id}`, {
    method: "PATCH",
    body: JSON.stringify(projectData),
  });
}

// Delete a project
export function deleteProject(id) {
  return apiRequest(`/projects/${id}`, {
    method: "DELETE",
  });
}
