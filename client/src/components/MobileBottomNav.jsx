import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MobileBottomNav.css";

const HomeIcon = ({ selected }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path
      d="M3.35 11.55 11.8 3.9a1.8 1.8 0 0 1 2.4 0l8.45 7.65a1.55 1.55 0 0 1-2.08 2.3l-.87-.78v6.55a3.1 3.1 0 0 1-3.1 3.1H9.2a3.1 3.1 0 0 1-3.1-3.1v-6.55l-.87.78a1.55 1.55 0 0 1-2.08-2.3Z"
      fill={selected ? "#fff" : "none"}
      stroke={selected ? "#111" : "currentColor"}
      strokeWidth={selected ? "1.2" : "2"}
      strokeLinejoin="round"
    />
    <path
      d="M8.2 18h9.6"
      stroke={selected ? "#111" : "currentColor"}
      strokeWidth="2.1"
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
