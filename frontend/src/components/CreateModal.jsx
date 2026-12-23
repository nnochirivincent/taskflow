
import { X } from "lucide-react";

export default function CreateModal({
  modal,
  saving,
  error,
  name,
  setName,
  description,
  setDescription,
  projectId,
  setProjectId,
  due,
  setDue,
  priority,
  setPriority,
  projects,
  saveItem,
  setModal,
}) {
  const isProject =
    modal === "project" || modal === "editProject";

  const isEditing =
    modal === "editProject" || modal === "editTask";

  return (
    <div
      className="overlay"
      onClick={() => !saving && setModal("")}
    >
      <form
        className="modal"
        onSubmit={saveItem}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="section-heading">
          <h2>
            {isEditing
              ? isProject
                ? "Edit project"
                : "Edit task"
              : isProject
                ? "Create project"
                : "Create task"}
          </h2>

          <button
            type="button"
            className="icon-button"
            disabled={saving}
            onClick={() => setModal("")}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <label>
          {isProject ? "Project name" : "Task title"}
        </label>

        <input
          required
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={
            isProject
              ? "e.g. Client Portal"
              : "e.g. Design dashboard"
          }
        />

        <label>
          {isProject ? "Description" : "Task description"}
        </label>

        <textarea
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          placeholder={
            isProject
              ? "Describe your project"
              : "Describe what needs to be done..."
          }
          rows={4}
        />

        {!isProject && (
          <>
            <label>Project</label>

            <select
              required
              value={projectId}
              onChange={(event) =>
                setProjectId(event.target.value)
              }
            >
              <option value="">Select a project</option>

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>

            <label>Priority</label>

            <select
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value)
              }
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <label>Due date</label>

            <input
              type="date"
              value={due}
              onChange={(event) => setDue(event.target.value)}
            />
          </>
        )}

        {error && (
          <p role="alert" aria-live="polite">
            {error}
          </p>
        )}

        <div className="modal-actions">
          <button
            type="button"
            className="secondary"
            disabled={saving}
            onClick={() => setModal("")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary"
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : isEditing
                ? "Update"
                : `Save ${isProject ? "project" : "task"}`}
          </button>
        </div>
      </form>
    </div>
  );
}
