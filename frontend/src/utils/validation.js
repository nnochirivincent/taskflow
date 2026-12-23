
export function validateProject(project) {
  if (!project.name || !project.name.trim()) {
    return "Please enter a project name.";
  }

  return "";
}

export function validateTask(task) {
  if (!task.title || !task.title.trim()) {
    return "Please enter a task title.";
  }

  if (!task.projectId) {
    return "Please select a project.";
  }

  return "";
}
