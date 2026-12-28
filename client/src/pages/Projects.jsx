import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coins,
  LoaderCircle,
  Plus,
  Rocket,
  Share2,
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
  const [deploySuccessId, setDeploySuccessId] = useState(null);

  useEffect(() => {
    if (!deploySuccessId) return undefined;
    const timeout = window.setTimeout(() => setDeploySuccessId(null), 1800);
    return () => window.clearTimeout(timeout);
  }, [deploySuccessId]);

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
      setDeploySuccessId(id);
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
              const copied = copiedId === website._id;
              const deploying = deployingId === website._id;
              const justDeployed = deploySuccessId === website._id;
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
                  {website.deployed && !justDeployed ? (
                    <button
                      type="button"
                      className="projects-card-action is-share"
                      onClick={(event) => { event.stopPropagation(); handleCopy(website); }}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      {copied ? <Check size={15} /> : <Share2 size={15} />}
                      <span>{copied ? "Link copied" : "Share Link"}</span>
                    </button>
                  ) : (
                    <div className={`projects-deploy-control${deploying ? " is-loading" : ""}${justDeployed ? " is-success" : ""}`}>
                      <button
                        type="button"
                        className="projects-card-action is-deploy"
                        disabled={deploying || justDeployed}
                        aria-busy={deploying}
                        onClick={(event) => { event.stopPropagation(); handleDeploy(website._id); }}
                        onKeyDown={(event) => event.stopPropagation()}
                      >
                        {deploying ? <LoaderCircle className="projects-deploy-spinner" size={17} /> : justDeployed ? <Check size={16} /> : null}
                        <span className="projects-action-label" key={deploying ? "deploying" : justDeployed ? "deployed" : "deploy-to-production"}>
                          {Array.from(deploying ? "Deploying" : justDeployed ? "Deployed" : "Deploy to production").map((letter, index) => (
                            <span className="projects-label-letter" key={`${letter}-${index}`} style={{ "--letter-index": index }}>{letter === " " ? "\u00a0" : letter}</span>
                          ))}
                        </span>
                      </button>
                      {!deploying && !justDeployed && (
                        <button
                          type="button"
                          className="projects-deploy-arrow"
                          aria-label={`Deploy ${website.title} to production`}
                          onClick={(event) => { event.stopPropagation(); handleDeploy(website._id); }}
                          onKeyDown={(event) => event.stopPropagation()}
                        >
                          <ArrowRight size={21} />
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>

    </div>
  );
};

export default Projects;
