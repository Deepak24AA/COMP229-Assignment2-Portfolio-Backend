import { useEffect, useState } from "react";
import "../src/project.css";

const API_BASE_URL =
  "https://comp229-assignment2-portfolio-backend-5jjx.onrender.com";

export default function Project() {
  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completion: "",
  });

  const [editingId, setEditingId] = useState(null);

  const jwtData = localStorage.getItem("jwt")
    ? JSON.parse(localStorage.getItem("jwt"))
    : null;

  const isAdmin = jwtData?.user?.role === "admin";

  const loadProjects = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/projects`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load projects.");
      }

      setProjects(data);
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      completion: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/projects/${editingId}`
        : `${API_BASE_URL}/api/projects`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save project.");
      }

      alert(
        editingId
          ? "Project updated successfully."
          : "Project added successfully."
      );

      resetForm();
      loadProjects();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);

    setFormData({
      title: project.title || "",
      description: project.description || "",
      completion: project.completion
        ? project.completion.substring(0, 10)
        : "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (projectId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/projects/${projectId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to delete project.");
      }

      alert("Project deleted successfully.");
      loadProjects();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section id="works">
      <h2 className="worksTitle">My Projects</h2>

      <span className="worksDesc">
        Below are some of the academic and personal projects I have completed.
      </span>

      {isAdmin && (
        <form className="projectForm" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit Project" : "Add Project"}</h3>

          <label htmlFor="title">Project Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="completion">Completion Date</label>
          <input
            id="completion"
            name="completion"
            type="date"
            value={formData.completion}
            onChange={handleChange}
          />

          <button type="submit">
            {editingId ? "Update Project" : "Add Project"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      )}

      <div className="worksImgs">
        {projects.length === 0 ? (
          <p>No projects found.</p>
        ) : (
          projects.map((project) => (
            <div className="projectCard" key={project._id}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {project.completion && (
                <p>
                  <strong>Completed:</strong>{" "}
                  {new Date(project.completion).toLocaleDateString()}
                </p>
              )}

              {isAdmin && (
                <div className="projectActions">
                  <button
                    type="button"
                    onClick={() => handleEdit(project)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project._id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}