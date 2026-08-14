import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../src/contact.css";

export default function Signin() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setUser({
      ...user,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        "https://comp229-assignment2-portfolio-backend-5jjx.onrender.com/api/auth/signin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to sign in.");
      }

      localStorage.setItem("jwt", JSON.stringify(data));

      alert("Login Successful!");

      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="contactPage">
      <h1>Sign In</h1>

      <div className="contactContainer">
        <form className="contactForm" onSubmit={handleSubmit}>
          <label htmlFor="signinEmail">Email</label>

          <input
            id="signinEmail"
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="signinPassword">Password</label>

          <input
            id="signinPassword"
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Sign In</button>
        </form>
      </div>
    </section>
  );
}