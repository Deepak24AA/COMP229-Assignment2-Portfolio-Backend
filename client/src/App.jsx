import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../components/layout.jsx";
import Home from "../components/Home.jsx";
import About from "./about.jsx";
import Education from "./education.jsx";
import Project from "./project.jsx";
import Contact from "./contact.jsx";
import Signup from "./signup.jsx";
import Signin from "./signin.jsx";
import PrivateRoute from "./PrivateRoute.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Layout />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />

        <Route
          path="/project"
          element={
            <PrivateRoute>
              <Project />
            </PrivateRoute>
          }
        />

        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </BrowserRouter>
  );
}