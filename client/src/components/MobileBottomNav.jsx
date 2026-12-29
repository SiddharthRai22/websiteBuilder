import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MobileBottomNav.css";

const HomeIcon = ({ selected }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path
      d="M3.5 11.4 11.15 4.8a2.8 2.8 0 0 1 3.7 0l7.65 6.6v9.1a2 2 0 0 1-2 2h-4.9v-5.9h-5.2v5.9H5.5a2 2 0 0 1-2-2z"
      fill={selected ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M9.2 15.2h7.6"
      stroke={selected ? "#fff" : "currentColor"}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const ProjectsIcon = ({ selected }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <rect x="3.5" y="3.5" width="8" height="8" rx="2.2" fill={selected ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" />
    <rect x="14.5" y="3.5" width="8" height="8" rx="2.2" fill={selected ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" />
    <rect x="3.5" y="14.5" width="8" height="8" rx="2.2" fill={selected ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" />
    <rect x="14.5" y="14.5" width="8" height="8" rx="2.2" fill={selected ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const homeActive = location.pathname === "/";
  const projectsActive = location.pathname === "/projects";

  return (
    <nav className="mobile-bottom-nav" aria-label="Main navigation">
      <button
        type="button"
        className={homeActive ? "is-active" : ""}
        aria-label="Home"
        aria-current={homeActive ? "page" : undefined}
        onClick={() => navigate("/")}
      >
        <span className="mobile-bottom-nav-highlight"><HomeIcon selected={homeActive} /></span>
      </button>
      <button
        type="button"
        className={projectsActive ? "is-active" : ""}
        aria-label="Projects"
        aria-current={projectsActive ? "page" : undefined}
        onClick={() => navigate("/projects")}
      >
        <span className="mobile-bottom-nav-highlight"><ProjectsIcon selected={projectsActive} /></span>
      </button>
    </nav>
  );
}
