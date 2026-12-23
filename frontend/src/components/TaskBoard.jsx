
import { Pencil, Trash2 } from "lucide-react";

export default function TaskBoard({
  statuses,
  filteredTasks,
  projects,
  selectedProject,
  setSelectedProject,
  selectedPriority,
  setSelectedPriority,
  updateStatus,
  onEditTask,
  onDeleteTask,
}) {
  return (
    <>
      <div
        className="board-filter"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <label>Project</label>

          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            <option value="">All projects</option>

            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Priority</label>

          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
          >
            <option value="All">All priorities</option>
            <option value="High">High priority</option>
            <option value="Medium">Medium priority</option>
            <option value="Low">Low priority</option>
          </select>
        </div>
      </div>

      <div className="board">
        {statuses.map((status) => {
          const statusTasks = filteredTasks.filter(
            (task) => task.status === status
          );

          return (
            <section className="board-column" key={status}>
              <h3>
                {status}
                <span>{statusTasks.length}</span>
              </h3>

              {statusTasks.map((task) => {
                const priority = task.priority || "Medium";

                return (
                  <article className="board-task" key={task.id}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <strong>{task.title}</strong>

                      <div
                        style={{
                          display: "flex",
                          gap: "4px",
                          flexShrink: 0,
                        }}
                      >
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => onEditTask(task)}
                          aria-label={`Edit ${task.title}`}
                          title="Edit task"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => onDeleteTask(task)}
                          aria-label={`Delete ${task.title}`}
                          title="Delete task"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    {task.description && (
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#64748b",
                          lineHeight: "1.6",
                          margin: "8px 0",
                          whiteSpace: "pre-wrap",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {task.description}
                      </p>
                    )}

                    <p className="muted">
                      {
                        projects.find(
                          (project) =>
                            String(project.id) ===
                            String(task.projectId)
                        )?.name
                      }
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        margin: "10px 0",
                      }}
                    >
                      <small style={{ color: "#64748b" }}>
                        Priority:
                      </small>

                      <span
                        style={{
                          padding: "4px 9px",
                          borderRadius: "20px",
                          fontSize: "11px",
                          fontWeight: 600,
                          background:
                            priority === "High"
                              ? "#fee2e2"
                              : priority === "Low"
                                ? "#dcfce7"
                                : "#fef3c7",
                          color:
                            priority === "High"
                              ? "#b91c1c"
                              : priority === "Low"
                                ? "#15803d"
                                : "#92400e",
                        }}
                      >
                        {priority}
                      </span>
                    </div>

                    {task.due && (
                      <small>Due: {task.due}</small>
                    )}

                    <select
                      value={task.status}
                      onChange={(e) =>
                        updateStatus(task.id, e.target.value)
                      }
                      aria-label={`Status of ${task.title}`}
                    >
                      {statuses.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </article>
                );
              })}

              {statusTasks.length === 0 && (
                <p className="muted">
                  No tasks in this category.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
