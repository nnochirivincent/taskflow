
import {
  Layers3,
  ArrowUpRight,
  CheckSquare,
  Pencil,
  Trash2,
} from "lucide-react";

export default function ProjectCard({
  project,
  tasks,
  showProject,
  onEdit,
  onDelete,
}) {
  const projectTasks = tasks.filter(
    (task) => String(task.projectId) === String(project.id)
  );

  const total = projectTasks.length;

  const done = projectTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = projectTasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const toDo = projectTasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const percent = total
    ? Math.round((done / total) * 100)
    : 0;

  return (
    <article className="project-card">
      <div className="project-top">
        <div
          className="project-icon"
          style={{ background: project.color }}
        >
          <Layers3 size={22} />
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          <button
            className="icon-button"
            onClick={() => onEdit(project)}
            aria-label={`Edit ${project.name}`}
            title="Edit project"
          >
            <Pencil size={17} />
          </button>

          <button
            className="icon-button"
            onClick={() => onDelete(project)}
            aria-label={`Delete ${project.name}`}
            title="Delete project"
          >
            <Trash2 size={17} />
          </button>

          <button
            className="icon-button"
            onClick={() => showProject(project.id)}
            aria-label={`Open ${project.name}`}
            title="Open project"
          >
            <ArrowUpRight size={19} />
          </button>
        </div>
      </div>

      <h3>{project.name}</h3>

      <p className="muted">
        {project.description || "Project workspace"}
      </p>

      <div className="progress-label">
        <span>Project progress</span>
        <strong>{percent}%</strong>
      </div>

      <div className="progress-track">
        <div
          style={{
            width: `${percent}%`,
            background: project.color,
            height: "100%",
            borderRadius: "inherit",
            transition: "width 0.3s ease",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "8px",
          marginTop: "18px",
        }}
      >
        <div
          style={{
            background: "#f1f5f9",
            padding: "10px 6px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <strong style={{ display: "block", fontSize: "18px" }}>
            {toDo}
          </strong>
          <small style={{ color: "#64748b" }}>To Do</small>
        </div>

        <div
          style={{
            background: "#fef3c7",
            padding: "10px 6px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <strong style={{ display: "block", fontSize: "18px" }}>
            {inProgress}
          </strong>
          <small style={{ color: "#92400e" }}>
            In Progress
          </small>
        </div>

        <div
          style={{
            background: "#dcfce7",
            padding: "10px 6px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <strong style={{ display: "block", fontSize: "18px" }}>
            {done}
          </strong>
          <small style={{ color: "#15803d" }}>
            Completed
          </small>
        </div>
      </div>

      <div className="project-footer">
        <span>
          <CheckSquare size={15} />
          {done}/{total} tasks completed
        </span>

        <button
          className="link-button"
          onClick={() => showProject(project.id)}
        >
          Open project
        </button>
      </div>
    </article>
  );
}
