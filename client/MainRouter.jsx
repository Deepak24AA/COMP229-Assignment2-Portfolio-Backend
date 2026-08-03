import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout.jsx";
import Home from "./components/Home.jsx";
import About from "./src/about.jsx";
import Education from "./src/education.jsx";
import Project from "./src/project.jsx";
import Contact from "./src/contact.jsx";

export default function MainRouter() {
  return (
    <>
      <Layout />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}