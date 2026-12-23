import { useState, useEffect } from "react";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

import {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from "../services/taskService";

import { getActivities } from "../services/activityService";

export default function useTaskFlowData() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Refresh activity history from MongoDB.
  async function refreshActivities() {
    try {
      const savedActivities = await getActivities();
      setActivities(savedActivities);
    } catch (err) {
      console.error("Could not refresh activities:", err.message);
    }
  }

  // Load projects, tasks and activities.
  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        setError("");

        const [savedProjects, savedTasks] = await Promise.all([
          getProjects(),
          getTasks(),
        ]);

        let savedActivities = [];

        // Activity history should not prevent the main
        // workspace from loading if its request fails.
        try {
          savedActivities = await getActivities();
        } catch (activityError) {
          console.error(
            "Could not load activities:",
            activityError.message
          );
        }

        if (!cancelled) {
          setProjects(savedProjects);
          setTasks(savedTasks);
          setActivities(savedActivities);
        }
      } catch (err) {
        if (!cancelled) {
          setError(`Could not load your data: ${err.message}`);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  // Create a project.
  async function addProject(projectData) {
    setSaving(true);
    setError("");

    try {
      const project = await createProject(projectData);

      setProjects((previous) => [...previous, project]);

      await refreshActivities();

      return project;
    } catch (err) {
      setError(`Could not save project: ${err.message}`);
      return null;
    } finally {
      setSaving(false);
    }
  }

  // Edit a project.
  async function editProject(id, projectData) {
    setSaving(true);
    setError("");

    try {
      const updatedProject = await updateProject(id, projectData);

      setProjects((previous) =>
        previous.map((project) =>
          project.id === id ? updatedProject : project
        )
      );

      await refreshActivities();

      return updatedProject;
    } catch (err) {
      setError(`Could not update project: ${err.message}`);
      return null;
    } finally {
      setSaving(false);
    }
  }

  // Delete a project and its tasks.
  async function removeProject(id) {
    setSaving(true);
    setError("");

    try {
      await deleteProject(id);

      setProjects((previous) =>
        previous.filter((project) => project.id !== id)
      );

      setTasks((previous) =>
        previous.filter((task) => task.projectId !== id)
      );

      await refreshActivities();

      return true;
    } catch (err) {
      setError(`Could not delete project: ${err.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  }

  // Create a task.
  async function addTask(taskData) {
    setSaving(true);
    setError("");

    try {
      const task = await createTask(taskData);

      setTasks((previous) => [...previous, task]);

      await refreshActivities();

      return task;
    } catch (err) {
      setError(`Could not save task: ${err.message}`);
      return null;
    } finally {
      setSaving(false);
    }
  }

  // Edit a task.
  async function editTask(id, taskData) {
    setSaving(true);
    setError("");

    try {
      const updatedTask = await updateTask(id, taskData);

      setTasks((previous) =>
        previous.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      await refreshActivities();

      return updatedTask;
    } catch (err) {
      setError(`Could not update task: ${err.message}`);
      return null;
    } finally {
      setSaving(false);
    }
  }

  // Update task status.
  async function changeTaskStatus(id, status) {
    setError("");

    try {
      const updatedTask = await updateTaskStatus(id, status);

      setTasks((previous) =>
        previous.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      await refreshActivities();

      return updatedTask;
    } catch (err) {
      setError(`Could not update task: ${err.message}`);
      return null;
    }
  }

  // Delete an individual task.
  async function removeTask(id) {
    setSaving(true);
    setError("");

    try {
      await deleteTask(id);

      setTasks((previous) =>
        previous.filter((task) => task.id !== id)
      );

      await refreshActivities();

      return true;
    } catch (err) {
      setError(`Could not delete task: ${err.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    projects,
    tasks,
    activities,

    loading,
    saving,
    error,
    setError,

    addProject,
    editProject,
    removeProject,

    addTask,
    editTask,
    removeTask,

    changeTaskStatus,
  };
}