import { useState } from "react";
import "../src/contact.css";

const API_BASE_URL =
  "https://comp229-assignment2-portfolio-backend-5jjx.onrender.com";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${API_BASE_URL}/api/contacts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstname: formData.firstName,
          lastname: formData.lastName,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit the form.");
      }

      alert("Thank you! Your message has been saved successfully.");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="contactPage">
      <h1>Contact Me</h1>

      <div className="contactContainer">
        <form className="contactForm" onSubmit={handleSubmit}>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>

        <div className="contactDetails">
          <h2>Contact Information</h2>

          <p>
            <strong>Phone:</strong>{" "}
            <a href="tel:+14167232829">416-723-2829</a>
          </p>

          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:dsharmarpht@gmail.com">
              dsharmarpht@gmail.com
            </a>
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/deepak-sharma-7250b083/"
              target="_blank"
              rel="noreferrer"
            >
              View LinkedIn Profile
            </a>
          </p>

          <p>
            <strong>Location:</strong> Brampton, Ontario
          </p>
        </div>
      </div>
    </section>
  );
}