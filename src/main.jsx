import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, Menu, X, Instagram, Mail } from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01",
    type: "FIELD NOTES · 2025",
    title: "The shape of a city",
    description: "A visual investigation into the overlooked systems, people, and small rituals that make a place feel alive.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    tag: "Urban research"
  },
  {
    number: "02",
    type: "LONG-FORM · 2024",
    title: "What remains unseen",
    description: "Tracing the stories behind everyday objects, using interviews, archival fragments, and on-the-ground research.",
    image: "https://images.unsplash.com/photo-1455390582262-044c faza?auto=format&fit=crop&w=1200&q=85".replace("044c faza","044c"),
    tag: "Documentary"
  },
  {
    number: "03",
    type: "PHOTO ESSAY · 2024",
    title: "Between the lines",
    description: "A study of public space and private memory told through photographs, notes, and collected observations.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    tag: "Photo essay"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>FIELD / NOTES<span>®</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#investigations" onClick={closeMenu}>Investigations</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-kicker"><span className="dot"></span> INDEPENDENT RESEARCH & VISUAL STORYTELLING</div>
          <div className="hero-grid">
            <h1>Looking closer.<br /><em>Finding the story.</em></h1>
            <div className="hero-aside">
              <p>Thoughtful investigations into places, people, and the details that often go unnoticed.</p>
              <a href="#investigations" className="round-link" aria-label="Explore investigations"><ArrowDownRight size={24} /></a>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2000&q=90" alt="Architectural details and light" />
            <div className="image-label"><span>FIG. 01</span><span>OBSERVATIONS IN CONTEXT</span><span>2025—ONGOING</span></div>
          </div>
          <div className="hero-foot"><span>BASED BETWEEN PLACES</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-label"><span>01 / ABOUT</span><span>THE PRACTICE</span></div>
          <div className="intro-content">
            <h2>Curiosity is a<br /><em>way of working.</em></h2>
            <div className="intro-copy">
              <p className="lead">I look for the connections hiding in plain sight — between a place and its people, between what is recorded and what is remembered.</p>
              <p>This is an independent practice for research, investigation, and visual storytelling. Each project begins with a question and develops through careful observation, conversations, and context.</p>
              <a className="text-link" href="#approach">Explore my approach <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="investigations section-pad" id="investigations">
          <div className="section-label"><span>02 / SELECTED WORK</span><span>2024 — 2025</span></div>
          <div className="section-heading">
            <h2>Investigations<span className="asterisk">✳</span></h2>
            <p>Selected inquiries, field notes, and visual essays.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div>
                <a className="project-image" href="#contact" aria-label={`Ask about ${project.title}`}>
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="image-arrow"><ArrowUpRight size={22} /></span>
                </a>
                <div className="project-info">
                  <div><span className="project-tag">{project.tag}</span><h3>{project.title}</h3></div>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="work-note"><span>MORE STORIES ARE IN PROGRESS</span><span>↘</span></div>
        </section>

        <section className="approach section-pad" id="approach">
          <div className="section-label"><span>03 / APPROACH</span><span>HOW I WORK</span></div>
          <div className="approach-grid">
            <h2>Research with<br /><em>an open mind.</em></h2>
            <div className="approach-items">
              <div className="approach-item"><span>01</span><div><h3>Observe</h3><p>Start with what is present. Notice patterns, gaps, and the small details that invite a closer look.</p></div></div>
              <div className="approach-item"><span>02</span><div><h3>Investigate</h3><p>Bring together interviews, documents, images, and different points of view to build context.</p></div></div>
              <div className="approach-item"><span>03</span><div><h3>Make meaning</h3><p>Shape the findings into clear, considered stories that remain curious about complexity.</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-label"><span>04 / CONTACT</span><span>OPEN FOR SELECT PROJECTS</span></div>
          <div className="contact-content">
            <h2>Have a question<br /><em>worth following?</em></h2>
            <p>For collaborations, research inquiries, or just to start a conversation.</p>
            <a className="contact-button" href="mailto:hello@example.com">Start a conversation <ArrowUpRight size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark" href="#home">FIELD / NOTES<span>®</span></a>
        <span>INDEPENDENT BY NATURE · © 2025</span>
        <div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="mailto:hello@example.com" aria-label="Email"><Mail size={17} /></a><a href="#home" aria-label="Back to top">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
