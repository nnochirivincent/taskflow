import {
  Plus,
  ArrowUpRight,
  CheckSquare,
  CalendarDays,
  Clock,
  AlertCircle,
  TrendingUp,
  Pencil,
  Trash2,
} from "lucide-react";

import { useTaskFlowContext } from "../context/TaskFlowContext";

import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import TaskBoard from "../components/TaskBoard";

const pageDescriptions = {
  Dashboard: "Here's what's happening in your workspace.",
  Projects: "Manage and explore your projects.",
  "Task Board": "Track work across every stage.",
  Calendar: "Review tasks with upcoming due dates.",
};

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDateAfterDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);

  return getLocalDateString(date);
}

function formatDueDate(date) {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}

// Format activity date and time.
function formatActivityTime(date) {
  if (!date) return "Just now";

  const activityDate = new Date(date);

  if (Number.isNaN(activityDate.getTime())) {
    return "Recently";
  }

  return activityDate.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

// Priority label.
function PriorityLabel({ priority }) {
  const value = priority || "Medium";

  const styles = {
    High: {
      background: "#fee2e2",
      color: "#b91c1c",
    },
    Medium: {
      background: "#fef3c7",
      color: "#92400e",
    },
    Low: {
      background: "#dcfce7",
      color: "#15803d",
    },
  };

  const style = styles[value] || styles.Medium;

  return (
    <span
      style={{
        ...style,
        padding: "4px 9px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {value}
    </span>
  );
}

// Deadline task.
function DeadlineTask({ task, projects, overdue = false }) {
  const project = projects.find(
    (item) => String(item.id) === String(task.projectId)
  );

  return (
    <div className="deadline-task">
      <div className="deadline-task-info">
        <strong>{task.title}</strong>

        <small>
          {project?.name || "No project assigned"}
        </small>
      </div>

      <div className="deadline-task-meta">
        <PriorityLabel priority={task.priority} />

        <span className={overdue ? "overdue-date" : "upcoming-date"}>
          {formatDueDate(task.due)}
        </span>
      </div>
    </div>
  );
}

// Recent activity item.
function ActivityItem({ activity }) {
  const iconMap = {
    project_created: Plus,
    project_updated: Pencil,
    project_deleted: Trash2,
    task_created: CheckSquare,
    task_updated: Pencil,
    task_status_changed: Clock,
    task_completed: CheckSquare,
    task_deleted: Trash2,
  };

  const ActivityIcon = iconMap[activity.action] || Clock;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "13px",
        padding: "14px 0",
        borderBottom: "1px solid #eef0f5",
      }}
    >
      <div
        style={{
          width: "36px",
          height: "36px",
          minWidth: "36px",
          borderRadius: "10px",
          background: "#eef2ff",
          color: "#4f46e5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIcon size={17} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            fontWeight: 600,
            color: "#172033",
            lineHeight: 1.5,
          }}
        >
          {activity.message}
        </p>

        <small
          style={{
            display: "block",
            marginTop: "5px",
            color: "#8992a5",
            fontSize: "11px",
          }}
        >
          {formatActivityTime(activity.createdAt)}
        </small>
      </div>
    </div>
  );
}

export default function Dashboard({
  page,
  loading,
  saving,
  error,
  stats,
  projects,
  tasks,
  filteredProjects,
  filteredTasks,
  statuses,
  selectedProject,
  setSelectedProject,
  selectedPriority,
  setSelectedPriority,
  showProject,
  updateStatus,
  goTo,
  openModal,
  search,
  onEditProject,
  onDeleteProject,
  onEditTask,
  onDeleteTask,
}) {
  // Get activity history from TaskFlow Context.
  const { activities = [] } = useTaskFlowContext();

  function renderProjectCard(project) {
    return (
      <ProjectCard
        key={project.id}
        project={project}
        tasks={tasks}
        showProject={showProject}
        onEdit={onEditProject}
        onDelete={onDeleteProject}
      />
    );
  }

  const today = getLocalDateString();
  const nextSevenDays = getDateAfterDays(7);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const totalTasks = tasks.length;

  const completionPercentage = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const overdueTasks = tasks
    .filter(
      (task) =>
        task.due &&
        task.due < today &&
        task.status !== "Completed"
    )
    .sort((a, b) => a.due.localeCompare(b.due));

  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.due &&
        task.due >= today &&
        task.due <= nextSevenDays &&
        task.status !== "Completed"
    )
    .sort((a, b) => a.due.localeCompare(b.due));

  return (
    <div className="content">
      <div className="page-heading">
        <div>
          <h1>{page}</h1>
          <p className="muted">{pageDescriptions[page]}</p>
        </div>

        <button
          className="primary"
          disabled={loading || saving}
          onClick={() =>
            openModal(page === "Projects" ? "project" : "task")
          }
        >
          <Plus size={18} />
          {page === "Projects" ? "New project" : "New task"}
        </button>
      </div>

      {error && !loading && (
        <p role="alert">{error}</p>
      )}

      {loading && (
        <p className="muted">Loading your workspace...</p>
      )}

      {!loading && page === "Dashboard" && (
        <>
          <div className="stats-grid">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* Overall completion overview */}

          <section className="completion-card">
            <div className="completion-header">
              <div>
                <div className="completion-title">
                  <TrendingUp size={19} />
                  <h2>Workspace overview</h2>
                </div>

                <p className="muted">
                  Your overall task completion progress.
                </p>
              </div>

              <span className="completion-percentage">
                {completionPercentage}%
              </span>
            </div>

            <div className="completion-track">
              <div
                style={{
                  width: `${completionPercentage}%`,
                }}
              />
            </div>

            <div className="completion-footer">
              <span>
                {completedTasks} completed
              </span>

              <span>
                {totalTasks - completedTasks} remaining
              </span>

              <span>
                {totalTasks} total tasks
              </span>
            </div>
          </section>

          {/* Deadline overview */}

          <div className="deadline-grid">
            <section className="deadline-card">
              <div className="deadline-heading">
                <div className="deadline-heading-icon overdue-icon">
                  <AlertCircle size={19} />
                </div>

                <div>
                  <h2>Overdue tasks</h2>
                  <p className="muted">
                    Tasks that need attention.
                  </p>
                </div>

                <span className="deadline-count overdue-count">
                  {overdueTasks.length}
                </span>
              </div>

              {overdueTasks.slice(0, 5).map((task) => (
                <DeadlineTask
                  key={task.id}
                  task={task}
                  projects={projects}
                  overdue
                />
              ))}

              {overdueTasks.length === 0 && (
                <div className="deadline-empty">
                  <CheckSquare size={22} />
                  <p>No overdue tasks. Great work!</p>
                </div>
              )}

              {overdueTasks.length > 5 && (
                <button
                  className="link-button deadline-link"
                  onClick={() => goTo("Task Board")}
                >
                  View all overdue tasks
                  <ArrowUpRight size={15} />
                </button>
              )}
            </section>

            <section className="deadline-card">
              <div className="deadline-heading">
                <div className="deadline-heading-icon upcoming-icon">
                  <CalendarDays size={19} />
                </div>

                <div>
                  <h2>Upcoming deadlines</h2>
                  <p className="muted">
                    Due within the next 7 days.
                  </p>
                </div>

                <span className="deadline-count upcoming-count">
                  {upcomingTasks.length}
                </span>
              </div>

              {upcomingTasks.slice(0, 5).map((task) => (
                <DeadlineTask
                  key={task.id}
                  task={task}
                  projects={projects}
                />
              ))}

              {upcomingTasks.length === 0 && (
                <div className="deadline-empty">
                  <Clock size={22} />
                  <p>No upcoming deadlines.</p>
                </div>
              )}

              {upcomingTasks.length > 5 && (
                <button
                  className="link-button deadline-link"
                  onClick={() => goTo("Calendar")}
                >
                  View calendar
                  <ArrowUpRight size={15} />
                </button>
              )}
            </section>
          </div>

          {/* Projects */}

          <div className="section-heading">
            <h2>Projects</h2>

            <button
              className="link-button"
              onClick={() => goTo("Projects")}
            >
              View all <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="projects-grid">
            {filteredProjects.map(renderProjectCard)}

            {filteredProjects.length === 0 && (
              <p className="muted">
                No projects found. Click New project to get started.
              </p>
            )}
          </div>

          {/* Recent tasks */}

          <div className="section-heading">
            <h2>Recent tasks</h2>

            <button
              className="link-button"
              onClick={() => goTo("Task Board")}
            >
              Open board <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="task-list">
            {tasks
              .filter((task) =>
                task.title
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .slice(-5)
              .reverse()
              .map((task) => (
                <div className="task-row" key={task.id}>
                  <span>
                    <CheckSquare size={17} />
                    {task.title}
                  </span>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <PriorityLabel priority={task.priority} />

                    <span
                      className={`status ${task.status
                        .replaceAll(" ", "-")
                        .toLowerCase()}`}
                    >
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}

            {tasks.length === 0 && (
              <p className="muted">No tasks created yet.</p>
            )}
          </div>

          {/* Recent Activity */}

          <section
            className="deadline-card"
            style={{ marginTop: "24px" }}
          >
            <div className="deadline-heading">
              <div className="deadline-heading-icon upcoming-icon">
                <Clock size={19} />
              </div>

              <div>
                <h2>Recent Activity</h2>
                <p className="muted">
                  A record of what's happening in your workspace.
                </p>
              </div>
            </div>

            {activities.length > 0 ? (
              activities.slice(0, 8).map((activity) => (
                <ActivityItem
                  key={activity._id}
                  activity={activity}
                />
              ))
            ) : (
              <div className="deadline-empty">
                <Clock size={22} />
                <p>
                  No activity yet. Your recent actions will appear here.
                </p>
              </div>
            )}
          </section>
        </>
      )}

      {!loading && page === "Projects" && (
        <div className="projects-grid">
          {filteredProjects.map(renderProjectCard)}

          {filteredProjects.length === 0 && (
            <p className="muted">
              No projects found. Click New project to get started.
            </p>
          )}
        </div>
      )}

      {!loading && page === "Task Board" && (
        <TaskBoard
          statuses={statuses}
          filteredTasks={filteredTasks}
          projects={projects}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          selectedPriority={selectedPriority}
          setSelectedPriority={setSelectedPriority}
          updateStatus={updateStatus}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      )}

      {!loading && page === "Calendar" && (
        <div className="task-list">
          <h2>Scheduled tasks</h2>

          {filteredTasks
            .filter((task) => task.due)
            .sort((a, b) => a.due.localeCompare(b.due))
            .map((task) => (
              <div className="task-row" key={task.id}>
                <span>{task.title}</span>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <PriorityLabel priority={task.priority} />
                  <span>{formatDueDate(task.due)}</span>
                </div>
              </div>
            ))}

          {!filteredTasks.some((task) => task.due) && (
            <p className="muted">
              No scheduled tasks yet. Add a due date when creating a task.
            </p>
          )}
        </div>
      )}
    </div>
  );
}