import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Check,
  Plus,
  Rocket,
  Share2,
} from "lucide-react";
import { serverUrl } from "../App";
import MobileBottomNav from "../components/MobileBottomNav";
import HomeNavbar from "../components/HomeNavbar";
import CreditIcon from "../components/CreditIcon";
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
    setActionError("");
    try {
      await navigator.clipboard.writeText(site.deployUrl);
      setCopiedId(site._id);
      window.setTimeout(() => setCopiedId((current) => current === site._id ? null : current), 2000);
    } catch {
      setActionError("Could not copy the project link");
    }
  };

  const openProject = (id) => navigate(`/editor/${id}`);
  const initial = userData?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="projects-page">
      <HomeNavbar />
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
              <CreditIcon size={16} />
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
        <div className="projects-desktop-header">
          <h1>Projects</h1>
          <button type="button" onClick={() => navigate("/generate")}>
            <Plus size={18} />
            <span>New project</span>
          </button>
        </div>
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
              const copied = copiedId === website._id;
              const deploying = deployingId === website._id;
              return (
                <article
                  key={website._id}
                  className="projects-card"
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
                  </div>

                  <div className="projects-card-meta">
                    <div className="projects-avatar" aria-hidden="true">{initial}</div>
                    <div className="projects-card-copy">
                      <h2 title={website.title}>{website.title}</h2>
                      <p>Last updated {new Date(website.updatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`projects-card-action ${website.deployed ? "is-share" : "is-deploy"}`}
                    disabled={deploying}
                    onClick={(event) => {
                      event.stopPropagation();
                      if (website.deployed) handleCopy(website);
                      else handleDeploy(website._id);
                    }}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    {copied ? <Check size={15} /> : website.deployed ? <Share2 size={15} /> : <Rocket size={15} />}
                    <span>{deploying ? "Deploying…" : copied ? "Link copied" : website.deployed ? "Share Link" : "Deploy"}</span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {userData && <MobileBottomNav />}

    </div>
  );
};

export default Projects;
