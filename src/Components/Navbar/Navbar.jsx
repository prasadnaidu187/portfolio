import "./Navbar.css";
import { useState } from "react";
import resume from "../../assets/Naidu_Prasad_FullStack_Developer.pdf";
import {
  FaGithub,
  FaLinkedinIn,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { HiOutlineDownload } from "react-icons/hi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-circle">P</div>

        <div>
          <h2>Prasad Naidu</h2>
          <span>Associate Product Engineer</span>
        </div>
      </div>

      <ul className={menuOpen ? "nav-menu active" : "nav-menu"}>
  <li>
    <a href="#home" onClick={() => setMenuOpen(false)}>
      Home
    </a>
  </li>

  <li>
    <a href="#about" onClick={() => setMenuOpen(false)}>
      About
    </a>
  </li>

  <li>
    <a href="#skills" onClick={() => setMenuOpen(false)}>
      Skills
    </a>
  </li>

  <li>
    <a href="#projects" onClick={() => setMenuOpen(false)}>
      Projects
    </a>
  </li>

  <li>
    <a href="#contact" onClick={() => setMenuOpen(false)}>
      Contact
    </a>
  </li>

  {/* Mobile Resume */}
  <li className="mobile-resume">
    <a
  href={resume}
  target="_blank"
  rel="noopener noreferrer"
>
  <HiOutlineDownload />
  Resume
</a>
  </li>
</ul>

      <div className="right-side">

  <a
    href="https://github.com/prasadnaidu187"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/prasad-naidu-a4a948243/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedinIn />
  </a>

  <button
  className="resume-btn"
  onClick={() => window.open(resume, "_blank")}
>
  <HiOutlineDownload />
  Resume
</button>

</div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );
}

export default Navbar;