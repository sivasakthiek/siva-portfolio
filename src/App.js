import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './compo/home';
import About from './compo/about';
import Nav from './compo/nav';
import Skills from './compo/skills';
import Journey from './compo/journey';
import Projects from './compo/projects';
import Contact from './compo/Contact';

function App() {
  return (
    <BrowserRouter>
      <Nav />   {/* fixed bar for all pages */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
