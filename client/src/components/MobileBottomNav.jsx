import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MobileBottomNav.css";

const HomeIcon = ({ selected }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path
      d="M3.2 12.1 11.55 4.4a2.1 2.1 0 0 1 2.9 0l8.35 7.7a1.65 1.65 0 0 1-2.24 2.42l-.76-.7v5.68a3 3 0 0 1-3 3h-7.6a3 3 0 0 1-3-3v-5.68l-.76.7A1.65 1.65 0 0 1 3.2 12.1Z"
      fill={selected ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M8.3 18.2h9.4"
      stroke={selected ? "#fff" : "currentColor"}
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
