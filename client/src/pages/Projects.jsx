import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Check,
  Coins,
  Ellipsis,
  Plus,
  Rocket,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import { serverUrl } from "../App";
import "./Projects.css";

const Projects = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [websites, setWebsites] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [deployingId, setDeployingId] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  useEffect(() => {
    const closeMenu = (event) => {
      if (event.key === "Escape") setMenuId(null);
    };
    const closeOnOutsideClick = (event) => {
      if (!event.target.closest?.("[data-project-menu]")) setMenuId(null);
    };

    window.addEventListener("keydown", closeMenu);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeMenu);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const handleGetAllWebsites = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-all`, {
          withCredentials: true,
        });
        if (!cancelled) setWebsites(result.data || []);
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError.response?.data?.message || "Failed to load projects");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    handleGetAllWebsites();
    return () => { cancelled = true; };
  }, []);

  const handleDeploy = async (id) => {
    setMenuId(null);
    setActionError("");
    setDeployingId(id);
    try {
      const result = await axios.get(`${serverUrl}/api/website/deploy/${id}`, {
        withCredentials: true,
      });
      setWebsites((prev) => prev.map((website) => website._id === id
        ? { ...website, deployed: true, deployUrl: result.data.url }
        : website));
      window.open(result.data.url, "_blank", "noopener,noreferrer");
    } catch (requestError) {
      setActionError(requestError.response?.data?.message || "Could not deploy this project");
    } finally {
      setDeployingId(null);
    }
  };

  const handleCopy = async (site) => {
    setMenuId(null);
    setActionError("");
    try {
      await navigator.clipboard.writeText(site.deployUrl);
      setCopiedId(site._id);
      window.setTimeout(() => setCopiedId((current) => current === site._id ? null : current), 2000);
    } catch {
      setActionError("Could not copy the project link");
    }
  };

  const toggleSelected = (id) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openProject = (id) => navigate(`/editor/${id}`);
  const initial = userData?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="projects-page">
      <header className="projects-topbar">
        <div className="projects-topbar-inner">
          <div className="projects-heading-row">
            <button
              type="button"
              className="projects-back"
              aria-label="Back to home"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={18} />
            </button>
            <h1>Projects</h1>
          </div>
          <div className="projects-top-actions">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="projects-credits"
              aria-label={`${userData?.credits ?? 0} credits. View pricing`}
            >
              <Coins size={16} />
              <span>{userData?.credits ?? 0} credits</span>
            </button>
            <button
              type="button"
              className="projects-new-button"
              onClick={() => navigate("/generate")}
            >
              <Plus size={18} />
              <span>New project</span>
            </button>
          </div>
        </div>
      </header>

      <main className="projects-main">
        {error && <p className="projects-error" role="status">{error}</p>}
        {actionError && <p className="projects-action-error" role="status">{actionError}</p>}

        {loading && (
          <div className="projects-loading" role="status">Loading your projects…</div>
        )}

        {!loading && !error && websites?.length === 0 && (
          <div className="projects-empty">
            <h2>No projects yet</h2>
            <p>Start with an idea and WebGen.ai will build your first website.</p>
            <button type="button" className="projects-new-button" onClick={() => navigate("/generate")}>
              <Plus size={18} /> New project
            </button>
          </div>
        )}

        {!loading && !error && websites?.length > 0 && (
          <div className="projects-grid">
            {websites.map((website) => {
              const selected = selectedIds.has(website._id);
              const copied = copiedId === website._id;
              const deploying = deployingId === website._id;
              return (
                <article
                  key={website._id}
                  className={`projects-card${selected ? " is-selected" : ""}`}
                  tabIndex={0}
                  aria-label={`Open project ${website.title}`}
                  onClick={() => openProject(website._id)}
                  onKeyDown={(event) => {
                    if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                      event.preventDefault();
                      openProject(website._id);
                    }
                  }}
                >
                  <div className="projects-preview">
                    <iframe
                      title={`${website.title} preview`}
                      srcDoc={website.latestCode}
                      scrolling="no"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="projects-preview-iframe"
                    />
                    <button
                      type="button"
                      className={`projects-select-checkbox${selected ? " is-checked" : ""}`}
                      aria-label={`${selected ? "Deselect" : "Select"} ${website.title}`}
                      aria-pressed={selected}
                      onClick={(event) => { event.stopPropagation(); toggleSelected(website._id); }}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      {selected && <Check size={14} strokeWidth={2.5} />}
                    </button>
                  </div>

                  <div className="projects-card-meta">
                    <div className="projects-avatar" aria-hidden="true">{initial}</div>
                    <div className="projects-card-copy">
                      <h2 title={website.title}>{website.title}</h2>
                      <p>Last updated {new Date(website.updatedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="projects-card-menu-wrap" data-project-menu>
                      <button
                        type="button"
                        className="projects-card-menu-trigger"
                        aria-label={`Actions for ${website.title}`}
                        aria-expanded={menuId === website._id}
                        onClick={(event) => {
                          event.stopPropagation();
                          setMenuId((current) => current === website._id ? null : website._id);
                        }}
                        onKeyDown={(event) => event.stopPropagation()}
                      >
                        <Ellipsis size={20} />
                      </button>
                      {menuId === website._id && (
                        <div className="projects-card-menu" onClick={(event) => event.stopPropagation()}>
                          {website.deployed ? (
                            <button type="button" onClick={() => handleCopy(website)}>
                              {copied ? <Check size={16} /> : <Share2 size={16} />}
                              {copied ? "Link copied" : "Share link"}
                            </button>
                          ) : (
                            <button type="button" disabled={deploying} onClick={() => handleDeploy(website._id)}>
                              <Rocket size={16} /> {deploying ? "Deploying…" : "Deploy"}
                            </button>
                          )}
                          <button type="button" onClick={() => { setMenuId(null); toggleSelected(website._id); }}>
                            <Check size={16} /> {selected ? "Deselect project" : "Select project"}
                          </button>
                          <button type="button" className="projects-delete-unavailable" disabled title="Project deletion is not available yet">
                            <Trash2 size={16} /> Delete unavailable
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {selectedIds.size > 0 && (
        <div className="projects-selection-bar" role="toolbar" aria-label="Selected projects actions">
          <span><strong>{selectedIds.size}</strong> selected</span>
          <span className="projects-selection-divider" aria-hidden="true" />
          <button type="button" disabled title="Project deletion is not available yet">
            <Trash2 size={16} /> Delete selected
          </button>
          <button
            type="button"
            className="projects-clear-selection"
            aria-label="Clear selection"
            onClick={() => setSelectedIds(new Set())}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
