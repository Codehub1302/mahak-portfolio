import "./App.css";
import myphoto from "./assets/myphoto.jpeg";
import { motion } from "framer-motion";

function App() {
return (
<>
{/* NAVBAR */}

```
  <nav className="navbar">
    <div className="logo">Mahak Soni</div>

    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  {/* HERO SECTION */}

  <section id="home" className="hero">
    <div className="stars"></div>

    <div className="content">
      <img src={myphoto} alt="Mahak Soni" className="profile" />

      <h1>Mahak Soni</h1>

      <div className="typing-container">
        <p className="typing">
          Frontend Developer | React Developer
        </p>
      </div>

      <button
        onClick={() =>
          document
            .getElementById("projects")
            .scrollIntoView({
              behavior: "smooth",
            })
        }
      >
        Explore Projects 🚀
      </button>

      <div className="scroll">↓</div>
    </div>
  </section>

  {/* ABOUT */}

  <motion.section
    id="about"
    className="about"
    initial={{ opacity: 0, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <h2>About Me</h2>

    <p>
      Hello! I'm Mahak Soni, a passionate Frontend Developer
      and technology enthusiast who loves transforming
      creative ideas into engaging digital experiences.

      I specialize in creating interactive web applications
      using HTML, CSS, JavaScript, Bootstrap, React and
      Node.js. I enjoy experimenting with animations,
      3D effects and modern UI/UX designs to create
      visually appealing and user-friendly websites.

      My goal is to continuously learn, grow and contribute
      to innovative projects while building impactful
      digital solutions.
    </p>
  </motion.section>

  {/* SKILLS */}

  <section id="skills" className="skills">
    <h2>My Skills</h2>

    <div className="skills-container">

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        HTML
      </motion.div>

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        CSS
      </motion.div>

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        JavaScript
      </motion.div>

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        React
      </motion.div>

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        Bootstrap
      </motion.div>

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        Node.js
      </motion.div>

      <motion.div
        className="skill-card"
        whileHover={{ scale: 1.1 }}
      >
        Git & GitHub
      </motion.div>

    </div>
  </section>

  {/* PROJECTS */}

  <section id="projects" className="projects">
    <h2>Projects</h2>

    <div className="project-container">

      <motion.div
        className="project-card"
        whileHover={{ scale: 1.05 }}
      >
        <h3>Amazon Clone</h3>

        <span>
          HTML • CSS • JavaScript • Bootstrap • React
        </span>

        <p>
          A modern Amazon-inspired e-commerce website
          with responsive design and interactive UI.
        </p>
      </motion.div>

      <motion.div
        className="project-card"
        whileHover={{ scale: 1.05 }}
      >
        <h3>Coffee Website</h3>

        <span>
          HTML • CSS • JavaScript • Bootstrap • React
        </span>

        <p>
          A stylish coffee website with animations,
          modern UI and responsive layouts.
        </p>
      </motion.div>

      <motion.div
        className="project-card"
        whileHover={{ scale: 1.05 }}
      >
        <h3>3D Portfolio Website</h3>

        <span>
          React • HTML • CSS • JavaScript • Node.js
        </span>

        <p>
          A modern portfolio featuring glassmorphism,
          animations and interactive sections.
        </p>
      </motion.div>

    </div>
  </section>

  {/* CONTACT */}

  <section id="contact" className="contact">

    <h2>Let's Build Something Amazing Together</h2>

    <p>
      I'm actively seeking Frontend Developer
      opportunities, internships and freelance
      projects. Feel free to connect with me.
    </p>

    <div className="contact-info">

      <a href="mailto:sonimahak106@gmail.com">
        📧 Email Me
      </a>

      <a
        href="https://github.com/Codehub1302"
        target="_blank"
        rel="noreferrer"
      >
        💻 GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/mahak-soni-70a319339"
        target="_blank"
        rel="noreferrer"
      >
        🔗 LinkedIn
      </a>

    </div>

    <a href="/Mahak_Soni_Resume.pdf" download>
      <button className="resume-btn">
        Download Resume 📄
      </button>
    </a>

  </section>

  {/* FOOTER */}

  <footer className="footer">
    <p>
      © 2026 Mahak Soni | Frontend Developer
    </p>
  </footer>
</>


);
}

export default App;


