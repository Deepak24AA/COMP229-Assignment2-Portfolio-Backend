import { useEffect, useState } from "react";
import "../src/education.css";

const API_BASE_URL =
  "https://comp229-assignment2-portfolio-backend-5jjx.onrender.com";

export default function Education() {
  const [qualifications, setQualifications] = useState([]);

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

  const loadQualifications = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/qualifications`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to load qualifications."
        );
      }

      setQualifications(data);
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    loadQualifications();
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
        ? `${API_BASE_URL}/api/qualifications/${editingId}`
        : `${API_BASE_URL}/api/qualifications`;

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
        throw new Error(
          data.error || "Unable to save qualification."
        );
      }

      alert(
        editingId
          ? "Qualification updated successfully."
          : "Qualification added successfully."
      );

      resetForm();
      loadQualifications();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (qualification) => {
    setEditingId(qualification._id);

    setFormData({
      title: qualification.title || "",
      description: qualification.description || "",
      completion: qualification.completion
        ? qualification.completion.substring(0, 10)
        : "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (qualificationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this qualification?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/qualifications/${qualificationId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to delete qualification."
        );
      }

      alert("Qualification deleted successfully.");
      loadQualifications();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="education">
      <h1>Education</h1>

      {isAdmin && (
        <form className="educationForm" onSubmit={handleSubmit}>
          <h2>
            {editingId
              ? "Edit Qualification"
              : "Add Qualification"}
          </h2>

          <label htmlFor="qualificationTitle">
            Qualification Title
          </label>

          <input
            id="qualificationTitle"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="qualificationDescription">
            Description
          </label>

          <textarea
            id="qualificationDescription"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="qualificationCompletion">
            Completion Date
          </label>

          <input
            id="qualificationCompletion"
            name="completion"
            type="date"
            value={formData.completion}
            onChange={handleChange}
          />

          <button type="submit">
            {editingId
              ? "Update Qualification"
              : "Add Qualification"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      )}

      <div className="educationList">
        {qualifications.length === 0 ? (
          <p>No qualifications found.</p>
        ) : (
          qualifications.map((qualification) => (
            <div
              className="education-card"
              key={qualification._id}
            >
              <h2>{qualification.title}</h2>

              <p>{qualification.description}</p>

              {qualification.completion && (
                <p>
                  <strong>Completed:</strong>{" "}
                  {new Date(
                    qualification.completion
                  ).toLocaleDateString()}
                </p>
              )}

              {isAdmin && (
                <div className="educationActions">
                  <button
                    type="button"
                    onClick={() =>
                      handleEdit(qualification)
                    }
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(qualification._id)
                    }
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