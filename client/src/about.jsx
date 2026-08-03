import ux from "../src/assets/ux.png";
import web from "../src/assets/web.png";
import app from "../src/assets/app.png";
import "../src/about.css";

export default function About() {
  return (
    <section id="skill">
      <span className="skillTitle">About Me</span>

      <span className="skillDesc">
        I am a Health Informatics Technology student at Centennial College with
        experience in web development, databases, healthcare information
        systems, software testing, and application development. I also have
        professional experience working in healthcare as a Pharmacy Technician.
      </span>

      <div className="skillBar">
        <img src={ux} alt="Healthcare Technology" className="skillBarImg" />

        <div className="skillBarText">
          <h2>Healthcare Technology</h2>

          <p>
            I understand healthcare workflows, clinical systems, data
            management, and the importance of secure and accurate health
            information.
          </p>
        </div>
      </div>

      <div className="skillBar">
        <img src={web} alt="Web Development" className="skillBarImg" />

        <div className="skillBarText">
          <h2>Web Development</h2>

          <p>
            I have experience building web applications using React, Node.js,
            Express, MongoDB, JavaScript, HTML, CSS, and REST APIs.
          </p>
        </div>
      </div>

      <div className="skillBar">
        <img src={app} alt="Software and Database Development" className="skillBarImg" />

        <div className="skillBarText">
          <h2>Software and Database Development</h2>

          <p>
            I have worked with Java, C#, SQL, Oracle, MongoDB, GitHub, Visual
            Studio, IntelliJ, Eclipse, and software testing tools.
          </p>
        </div>
      </div>
    </section>
  );
}