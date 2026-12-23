
import { useState } from "react";

import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CalendarDays,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CreateModal from "./components/CreateModal";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import {
  TaskFlowProvider,
  useTaskFlowContext,
} from "./context/TaskFlowContext";

import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";

import {
  validateProject,
  validateTask,
} from "./utils/validation";

import "./App.css";

const statuses = ["To Do", "In Progress", "Completed"];

const colors = [
  "#6366f1",
  "#0d9488",
  "#e58b36",
  "#db2777",
  "#2563eb",
];

// ========================================
// AUTHENTICATED DASHBOARD
// ========================================

function AppContent({ onLogout, user }) {
  const {
    projects,
    tasks,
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
  } = useTaskFlowContext();

  const [page, setPage] = useState("Dashboard");
  const [modal, setModal] = useState("");
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [editingId, setEditingId] = useState(null);

  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: FolderKanban,
      color: "#6366f1",
    },
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: CheckSquare,
      color: "#0d9488",
    },
    {
      label: "Completed Tasks",
      value: tasks.filter(
        (task) => task.status === "Completed"
      ).length,
      icon: CheckSquare,
      color: "#16a34a",
    },
    {
      label: "Pending Tasks",
      value: tasks.filter(
        (task) => task.status !== "Completed"
      ).length,
      icon: CalendarDays,
      color: "#e58b36",
    },
  ];

  function resetForm() {
    setName("");
    setDescription("");
    setProjectId("");
    setDue("");
    setPriority("Medium");
    setEditingId(null);
    setError("");
  }

  function openModal(type) {
    resetForm();
    setModal(type);
  }

  function closeModal() {
    setModal("");
    resetForm();
  }

  function openEditProject(project) {
    resetForm();
    setEditingId(project.id);
    setName(project.name || "");
    setDescription(project.description || "");
    setModal("editProject");
  }

  function openEditTask(task) {
    resetForm();
    setEditingId(task.id);
    setName(task.title || "");
    setDescription(task.description || "");
    setProjectId(String(task.projectId || ""));
    setDue(task.due || "");
    setPriority(task.priority || "Medium");
    setModal("editTask");
  }

  async function saveItem(event) {
    event.preventDefault();
    setError("");

    if (modal === "project" || modal === "editProject") {
      const validationError = validateProject({
        name,
        description,
      });

      if (validationError) {
        setError(validationError);
        return;
      }

      let result;

      if (modal === "editProject") {
        if (editingId === null) {
          setError("No project was selected for editing.");
          return;
        }

        result = await editProject(editingId, {
          name: name.trim(),
          description: description.trim(),
        });
      } else {
        result = await addProject({
          id: Date.now(),
          name: name.trim(),
          description: description.trim(),
          color: colors[projects.length % colors.length],
        });
      }

      if (result) closeModal();
      return;
    }

    if (modal === "task" || modal === "editTask") {
      const validationError = validateTask({
        title: name,
        projectId,
      });

      if (validationError) {
        setError(validationError);
        return;
      }

      let result;

      if (modal === "editTask") {
        if (editingId === null) {
          setError("No task was selected for editing.");
          return;
        }

        result = await editTask(editingId, {
          title: name.trim(),
          description: description.trim(),
          projectId: Number(projectId),
          due,
          priority,
        });
      } else {
        result = await addTask({
          id: Date.now(),
          title: name.trim(),
          description: description.trim(),
          projectId: Number(projectId),
          status: "To Do",
          due,
          priority,
        });
      }

      if (result) closeModal();
    }
  }

  async function updateStatus(taskId, newStatus) {
    await changeTaskStatus(taskId, newStatus);
  }

  async function deleteProject(project) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"? Its associated tasks will also be deleted.`
    );

    if (confirmed) {
      await removeProject(project.id);
    }
  }

  async function deleteTask(task) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (confirmed) {
      await removeTask(task.id);
    }
  }

  function goTo(destination) {
    setPage(destination);
    setSelectedProject("");
    setSelectedPriority("All");
    setMobileMenu(false);
  }

  function showProject(project) {
    setSelectedProject(String(project.id));
    setSelectedPriority("All");
    setPage("Task Board");
  }

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredTasks = tasks.filter((task) => {
    const project = projects.find(
      (item) => item.id === task.projectId
    );

    const matchesSearch =
      `${task.title} ${task.description || ""} ${project?.name || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesProject =
      !selectedProject ||
      String(task.projectId) === selectedProject;

    const matchesPriority =
      page !== "Task Board" ||
      selectedPriority === "All" ||
      (task.priority || "Medium") === selectedPriority;

    return (
      matchesSearch &&
      matchesProject &&
      matchesPriority
    );
  });

  return (
    <div className="app-shell">
      <Sidebar
        nav={nav}
        page={page}
        goTo={goTo}
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
        user={user}
        onLogout={onLogout}
      />

      <main className="main-content">
        <Topbar
          page={page}
          search={search}
          setSearch={setSearch}
          setMobileMenu={setMobileMenu}
        />

        <Dashboard
          page={page}
          loading={loading}
          saving={saving}
          error={error}
          stats={stats}
          projects={projects}
          tasks={tasks}
          filteredProjects={filteredProjects}
          filteredTasks={filteredTasks}
          statuses={statuses}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          selectedPriority={selectedPriority}
          setSelectedPriority={setSelectedPriority}
          showProject={showProject}
          updateStatus={updateStatus}
          goTo={goTo}
          openModal={openModal}
          search={search}
          onEditProject={openEditProject}
          onDeleteProject={deleteProject}
          onEditTask={openEditTask}
          onDeleteTask={deleteTask}
        />
      </main>

      {modal && (
        <CreateModal
          modal={modal}
          saving={saving}
          error={error}
          name={name}
          setName={setName}
          description={description}
          setDescription={setDescription}
          projectId={projectId}
          setProjectId={setProjectId}
          due={due}
          setDue={setDue}
          priority={priority}
          setPriority={setPriority}
          projects={projects}
          saveItem={saveItem}
          setModal={closeModal}
        />
      )}
    </div>
  );
}

const nav = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Projects", icon: FolderKanban },
  { label: "Task Board", icon: CheckSquare },
  { label: "Calendar", icon: CalendarDays },
];

// ========================================
// APPLICATION ROUTING
// ========================================

function AppRouter() {
  const {
    user,
    authLoading,
    authError,
    login,
    register,
    logout,
  } = useAuth();

  const [view, setView] = useState("home");
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin(email, password) {
    setSubmitting(true);

    try {
      return await login(email, password);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegister(name, email, password) {
    setSubmitting(true);

    try {
      return await register(name, email, password);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    const successful = await logout();

    if (successful) {
      setView("home");
    }
  }

  if (authLoading) {
    return (
      <div className="app-loading-screen">
        <div className="app-loading-spinner" />
        <p>Preparing your workspace...</p>
      </div>
    );
  }

  if (user) {
    return (
      <TaskFlowProvider>
        <AppContent
          user={user}
          onLogout={handleLogout}
        />
      </TaskFlowProvider>
    );
  }

  if (view === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onNavigate={setView}
        error={authError}
        loading={submitting}
      />
    );
  }

  if (view === "register") {
    return (
      <Register
        onRegister={handleRegister}
        onNavigate={setView}
        error={authError}
        loading={submitting}
      />
    );
  }

  return (
    <Home
      onLogin={() => setView("login")}
      onRegister={() => setView("register")}
    />
  );
}

// ========================================
// ROOT APPLICATION
// ========================================

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
