import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import football1 from "../src/assets/football1.jfif";
import "../src/index.css";

export default function Layout() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    setIsLoggedIn(!!jwt);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    navigate("/signin");
  };

  return (
    <header className="navbar">
      <div className="logoSection">
        <img src={football1} alt="Logo" className="football" />
        <h1>My Portfolio</h1>
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/education">Education</Link>
        <Link to="/project">Projects</Link>
        <Link to="/contact">Contact</Link>

        {!isLoggedIn ? (
          <>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        ) : (
          <button type="button" onClick={handleSignOut}>
            Sign Out
          </button>
        )}
      </nav>
    </header>
  );
}