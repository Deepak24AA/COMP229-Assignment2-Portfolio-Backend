import Deepak from '../src/assets/Deepak.png';
import hire from '../src/assets/hire.jpg';
import { Link } from 'react-router-dom';
import '../src/home.css';

export default function Home() {
  return (
    <section id="intro">
      <div className="introContent">

        <div className="introTextSection">
          <span className="hello">Hello,</span>

          <h1 className="introTitle">
            I am <span className="introName">Deepak Sharma</span>
          </h1>

          <h2 className="introRole">
            Health Informatics Technology Student
          </h2>

          <p className="introPara">
            I am a Health Informatics Technology student at Centennial College
            with experience in React, Node.js, MongoDB, Java, C#, SQL, Oracle,
            web application development, and healthcare information systems.
            I enjoy building modern web applications and healthcare technology
            solutions.
          </p>

          <Link to="/contact">
            <button className="btn" type="button">
              <img src={hire} alt="Contact me" />
            </button>
          </Link>
        </div>

        <div className="introImageSection">
          <img
            src={Deepak}
            alt="Deepak Sharma"
            className="bbg"
          />
        </div>

      </div>
    </section>
  );
}