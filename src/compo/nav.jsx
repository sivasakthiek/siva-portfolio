import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import "./nav.css";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">
        <h1>சிவா</h1>
      </div>

      {/* Hamburger */}
      <div
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li onClick={() => setMenuOpen(false)}>
          <NavLink to="/" end>Home</NavLink>
        </li>

        <li onClick={() => setMenuOpen(false)}>
          <NavLink to="/about">About Me</NavLink>
        </li>

        <li onClick={() => setMenuOpen(false)}>
          <NavLink to="/skills">Skills</NavLink>
        </li>

        <li onClick={() => setMenuOpen(false)}>
          <NavLink to="/journey">Journey</NavLink>
        </li>

        <li onClick={() => setMenuOpen(false)}>
          <NavLink to="/projects">Projects</NavLink>
        </li>

        <li onClick={() => setMenuOpen(false)}>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>
    </header>
  );
};

export default Nav;
