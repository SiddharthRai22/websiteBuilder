import { ArrowLeft, ArrowUpRight, Check, Plus, Rocket, Search, Share2 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { motion as Motion } from "motion/react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../config";

const Dashboard = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [websites, setWebsites] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [deployingId, setDeployingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleDeploy = async (id) => {
    setDeployingId(id);
    try {
      const result = await axios.get(`${serverUrl}/api/website/deploy/${id}`, {
        withCredentials: true,
      });
      setWebsites((prev) =>
        prev.map((w) =>
          w._id === id
            ? { ...w, deployed: true, deployUrl: result.data.url }
            : w
        )
      );
      window.open(`${result.data.url}`, "_blank");
    } catch (error) {
      console.log(error);
    } finally {
      setDeployingId(null);
    }
  };

  useEffect(() => {
    const handleGetAllWebsites = async () => {
      setLoading(true);
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-all`, {
          withCredentials: true,
        });
        setWebsites(Array.isArray(result.data) ? result.data : []);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError(error.response?.data?.message || "Failed to load websites");
        setLoading(false);
      }
    };
    handleGetAllWebsites();
  }, []);

  const handleCopy = async (site) => {
    await navigator.clipboard.writeText(site.deployUrl);
    setCopiedId(site._id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredWebsites = useMemo(() => {
    if (!websites) return [];
    return websites.filter((w) => {
      const matchesQuery = w.title
        ?.toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "deployed" && w.deployed) ||
        (statusFilter === "draft" && !w.deployed);
      return matchesQuery && matchesStatus;
    });
  }, [websites, searchQuery, statusFilter]);

  const deployedCount = useMemo(
    () => (websites ? websites.filter((w) => w.deployed).length : 0),
    [websites]
  );

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c]">
      <header className="sticky top-0 z-40 bg-[#f7f4ed]/90 backdrop-blur-md border-b border-[#eceae4]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="w-9 h-9 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <h1 className="text-lg font-semibold tracking-[-0.02em]">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm text-[#5f5f5d] hover:text-[#1c1c1c] transition tabular-nums whitespace-nowrap"
            >
              <span className="font-semibold text-[#1c1c1c]">
                {userData.credits}
              </span>{" "}
              credits
            </button>
            <button
              type="button"
              className="btn-dark inline-flex items-center gap-1.5 text-sm font-normal whitespace-nowrap shrink-0"
              onClick={() => navigate("/generate")}
            >
              <Plus size={15} />
              <span>New Website</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-12">
        <Motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8 border-b border-[#eceae4] flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="text-sm text-[#5f5f5d] mb-1">Welcome back</p>
            <h2 className="text-[32px] md:text-[36px] font-semibold tracking-[-0.9px] leading-[1.1]">
              {userData.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm">
            <div>
              <p className="text-xs text-[#5f5f5d]">Projects</p>
              <p className="text-xl font-semibold tabular-nums">
                {websites ? websites.length : 0}
              </p>
            </div>
            <div className="h-8 w-px bg-[#eceae4]" />
            <div>
              <p className="text-xs text-[#5f5f5d]">Published</p>
              <p className="text-xl font-semibold tabular-nums">
                {deployedCount}
              </p>
            </div>
            <div className="h-8 w-px bg-[#eceae4]" />
            <div>
              <p className="text-xs text-[#5f5f5d]">Credits</p>
              <p className="text-xl font-semibold tabular-nums">
                {userData.credits}
              </p>
            </div>
          </div>
        </Motion.div>

        <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5f5f5d]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="warm-input w-full pl-9 pr-3 py-2 text-sm"
            />
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-[8px] border border-[#eceae4] bg-[#f7f4ed] self-start sm:self-auto">
            {[
              { key: "all", label: "All" },
              { key: "deployed", label: "Published" },
              { key: "draft", label: "Drafts" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3 py-1.5 text-xs rounded-[6px] transition whitespace-nowrap ${
                  statusFilter === tab.key
                    ? "bg-[#1c1c1c] text-[#fcfbf8]"
                    : "text-[#5f5f5d] hover:text-[#1c1c1c]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-[12px] border border-[#eceae4] overflow-hidden animate-pulse"
              >
                <div className="h-44 bg-[#eceae4]/60" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-2/3 bg-[#eceae4] rounded" />
                  <div className="h-3 w-1/2 bg-[#eceae4] rounded" />
                  <div className="h-9 w-full bg-[#eceae4] rounded mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="mt-16 rounded-[12px] border border-red-200 bg-red-50 px-6 py-8 text-center text-sm text-red-800">
            {error}
          </div>
        )}

        {!loading && !error && websites?.length === 0 && (
          <div className="mt-12 rounded-[16px] border border-[#eceae4] px-6 py-16 text-center">
            <h3 className="text-[20px] font-semibold text-[#1c1c1c] mb-2">
              No websites yet
            </h3>
            <p className="text-sm text-[#5f5f5d] max-w-md mx-auto mb-6">
              Describe your first website idea and WebGen.ai will generate responsive HTML, CSS, and JavaScript in seconds.
            </p>
            <button
              type="button"
              onClick={() => navigate("/generate")}
              className="btn-dark text-sm font-normal"
            >
              Create First Website
            </button>
          </div>
        )}

        {!loading &&
          !error &&
          websites?.length > 0 &&
          filteredWebsites.length === 0 && (
            <div className="mt-12 rounded-[12px] border border-[#eceae4] px-6 py-12 text-center text-sm text-[#5f5f5d]">
              No projects match your current search or filter.
            </div>
          )}

        {!loading && !error && filteredWebsites.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
            {filteredWebsites.map((w, i) => {
              const copied = copiedId === w._id;
              const isDeploying = deployingId === w._id;
              return (
                <Motion.article
                  key={w._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(i * 0.04, 0.2),
                    duration: 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] hover:border-[#1c1c1c]/40 transition flex flex-col overflow-hidden"
                >
                  <div
                    className="relative h-44 bg-white border-b border-[#eceae4] cursor-pointer overflow-hidden"
                    onClick={() => navigate(`/editor/${w._id}`)}
                  >
                    <iframe
                      title={w.title}
                      srcDoc={w.latestCode}
                      scrolling="no"
                      className="absolute inset-0 w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                    />
                  </div>

                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <h3
                      onClick={() => navigate(`/editor/${w._id}`)}
                      className="text-[18px] font-normal leading-[1.3] text-[#1c1c1c] line-clamp-2 cursor-pointer hover:underline underline-offset-4 decoration-[#1c1c1c]/40"
                    >
                      {w.title}
                    </h3>

                    <p className="text-xs text-[#5f5f5d] tabular-nums">
                      Updated {new Date(w.updatedAt).toLocaleDateString()} ·{" "}
                      <span className="text-[#1c1c1c]">
                        {w.deployed ? "Published" : "Draft"}
                      </span>
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#eceae4] flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/editor/${w._id}`)}
                        className="btn-ghost flex-1 text-xs font-normal whitespace-nowrap"
                      >
                        Open Editor
                      </button>

                      {!w.deployed ? (
                        <button
                          type="button"
                          disabled={isDeploying}
                          onClick={() => handleDeploy(w._id)}
                          className="btn-dark flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-normal whitespace-nowrap disabled:opacity-60"
                        >
                          <Rocket size={13} />
                          <span>{isDeploying ? "Publishing..." : "Deploy"}</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleCopy(w)}
                            className="btn-ghost flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-normal whitespace-nowrap"
                          >
                            {copied ? (
                              <>
                                <Check size={13} />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Share2 size={13} />
                                <span>Share Link</span>
                              </>
                            )}
                          </button>
                          <a
                            href={w.deployUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open live site"
                            className="w-9 h-9 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/5 transition shrink-0"
                          >
                            <ArrowUpRight size={15} />
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </Motion.article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
