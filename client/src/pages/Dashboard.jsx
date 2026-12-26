import { ArrowLeft, Rocket, Share2, Check, Plus, Coins } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";

const Dashboard = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [websites, setWebsites] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const handleDeploy = async (id) => {
    try {
      const result = await axios.get(`${serverUrl}/api/website/deploy/${id}`, {
        withCredentials: true,
      });
      window.open(`${result.data.url}`, "_blank");
      setWebsites((prev) =>
        prev.map((w) =>
          w._id === id
            ? { ...w, deployed: true, deployUrl: result.data.url }
            : w,
        ),
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const handleGetAllWebsites = async () => {
      setLoading(true);
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-all`, {
          withCredentials: true,
        });
        setWebsites(result.data || []);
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

  return (
    <div className="min-h-screen bg-[#faf8fd] text-obsidian">
      <header className="workspace-nav sticky top-0 z-40 bg-[#faf8fd]/90 backdrop-blur-md border-b border-[#eaebee]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="p-2 rounded-[8px] text-[#666666] hover:text-obsidian hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-[16px] font-semibold text-obsidian">
              Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-bone border border-[#eaebee] text-[14px] text-obsidian hover:border-[rgba(0,0,0,0.4)] transition-colors cursor-pointer"
            >
              <Coins size={14} className="text-[#666666]" />
              <span>{userData.credits} credits</span>
            </button>
            <button
              type="button"
              className="btn-inset-dark inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-normal cursor-pointer"
              onClick={() => navigate("/generate")}
            >
              <Plus size={15} />
              <span>New Website</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="dashboard-heading mb-10 pb-8 border-b border-[#eaebee] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[14px] text-[#666666] mb-1">Welcome Back</p>
            <h1 className="text-[36px] sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.9px] sm:tracking-[-1.2px] text-obsidian">
              {userData.name}
            </h1>
          </div>
          {websites && (
            <p className="text-[14px] text-[#666666]">
              {websites.length} {websites.length === 1 ? "project" : "projects"}
            </p>
          )}
        </div>

        {loading && (
          <div className="py-24 text-center text-[16px] text-[#666666]">
            Loading your websites...
          </div>
        )}

        {error && !loading && (
          <div className="py-24 text-center text-[16px] text-obsidian">
            {error}
          </div>
        )}

        {!loading && !error && websites?.length == 0 && (
          <div className="rounded-[8px] bg-[#ffffff] border border-[#eaebee] p-12 text-center max-w-lg mx-auto my-12">
            <h2 className="text-[24px] font-semibold tracking-[-0.5px] text-obsidian mb-2">
              No websites yet
            </h2>
            <p className="text-[14px] text-[#666666] mb-6 leading-[1.5]">
              Describe your first idea and let AI generate a clean, responsive
              site in seconds.
            </p>
            <button
              type="button"
              onClick={() => navigate("/generate")}
              className="btn-inset-dark inline-flex items-center gap-2 px-5 py-2.5 text-[14px] cursor-pointer"
            >
              <Plus size={15} />
              <span>Create your first website</span>
            </button>
          </div>
        )}

        {!loading && !error && websites?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((w, i) => {
              const copied = copiedId === w._id;
              return (
                <div
                  key={w._id || i}
                  className="project-card group transition-colors flex flex-col overflow-hidden"
                >
                  <div
                    className="project-thumb relative bg-bone cursor-pointer overflow-hidden border-b border-[#eaebee]"
                    onClick={() => navigate(`/editor/${w._id}`)}
                  >
                    <iframe
                      title={w.title}
                      srcDoc={w.latestCode}
                      scrolling="no"
                      className="absolute inset-0 w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                    />
                  </div>

                  <div className="p-5 flex flex-col gap-4 flex-1">
                    <div
                      className="cursor-pointer"
                      onClick={() => navigate(`/editor/${w._id}`)}
                    >
                      <h3 className="text-[20px] font-semibold leading-[1.25] text-obsidian line-clamp-1 mb-1">
                        {w.title}
                      </h3>
                      <p className="text-[14px] text-[#666666]">
                        Last updated{" "}
                        {new Date(w.updatedAt).toLocaleDateString()}
                      </p>
                    </div>

                    {!w.deployed ? (
                      <button
                        type="button"
                        className="btn-inset-dark mt-auto flex items-center justify-center gap-2 px-4 py-2 text-[14px] font-normal cursor-pointer"
                        onClick={() => handleDeploy(w._id)}
                      >
                        <Rocket size={15} />
                        <span>Deploy</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleCopy(w)}
                        className={`mt-auto flex items-center justify-center gap-2 px-4 py-2 text-[14px] font-normal transition-colors cursor-pointer ${
                          copied ? "btn-inset-dark" : "btn-ghost-warm"
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check size={14} />
                            <span>Link Copied</span>
                          </>
                        ) : (
                          <>
                            <Share2 size={14} />
                            <span>Share Link</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
