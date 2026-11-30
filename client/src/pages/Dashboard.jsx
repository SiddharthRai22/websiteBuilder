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
    <div className="min-h-screen bg-[#F5F5F0] text-[#111111] flex flex-col">
      <header className="sticky top-0 z-40 bg-[#F5F5F0]/95 backdrop-blur-sm border-b border-[#111111]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="p-2 rounded-xl text-[#555555] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs uppercase tracking-[0.05em] font-medium text-[#111111]">
              Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111111] text-[#F5F5F0] text-xs uppercase tracking-[0.05em] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
            >
              <Coins size={13} className="text-[#D1FF00]" />
              <span>{userData.credits} Credits</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer"
              onClick={() => navigate("/generate")}
            >
              <Plus size={14} />
              <span>New Website</span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Welcome Band */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.05em] text-[#555555] block mb-2">
            Welcome Back
          </span>
          <h1 className="font-[var(--font-display)] font-bold text-4xl sm:text-[4rem] leading-[0.95] tracking-[-0.02em] text-[#111111]">
            {userData.name}
          </h1>
        </div>
        {websites && (
          <span className="px-3 py-1.5 rounded-xl bg-[#111111] text-[#D1FF00] text-xs uppercase tracking-[0.05em] w-fit">
            {websites.length} {websites.length === 1 ? "Project" : "Projects"}
          </span>
        )}
      </section>

      {/* Dark Immersive Gallery Field */}
      <main className="flex-1 bg-[#111111] text-[#F5F5F0] px-5 sm:px-8 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {loading && (
            <div className="py-20 text-center text-xs uppercase tracking-[0.05em] text-[#A1A1AA]">
              Loading your websites...
            </div>
          )}

          {error && !loading && (
            <div className="py-20 text-center text-sm text-[#D1FF00]">
              {error}
            </div>
          )}

          {!loading && !error && websites?.length == 0 && (
            <div className="rounded-2xl bg-[#1A1A1A] border border-[#333333] p-12 text-center max-w-lg mx-auto my-8">
              <h2 className="font-[var(--font-display)] font-bold text-3xl tracking-[-0.02em] text-[#F5F5F0] mb-3">
                No websites yet
              </h2>
              <p className="text-sm font-light text-[#A1A1AA] mb-7 leading-[1.5]">
                Describe your first idea and let AI generate a complete,
                responsive site in seconds.
              </p>
              <button
                type="button"
                onClick={() => navigate("/generate")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer"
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
                    className="group rounded-2xl bg-[#1A1A1A] border border-[#333333] hover:border-[#D1FF00] transition-colors flex flex-col overflow-hidden p-4"
                  >
                    <div
                      className="relative h-44 rounded-xl bg-[#111111] cursor-pointer overflow-hidden border border-[#333333]"
                      onClick={() => navigate(`/editor/${w._id}`)}
                    >
                      <iframe
                        title={w.title}
                        srcDoc={w.latestCode}
                        scrolling="no"
                        className="absolute inset-0 w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                      />
                    </div>

                    <div className="pt-4 flex flex-col gap-4 flex-1">
                      <div
                        className="cursor-pointer flex items-start justify-between gap-3"
                        onClick={() => navigate(`/editor/${w._id}`)}
                      >
                        <h3 className="text-base font-normal text-[#F5F5F0] line-clamp-1">
                          {w.title}
                        </h3>
                        <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] shrink-0">
                          {new Date(w.updatedAt).getFullYear()}
                        </span>
                      </div>

                      {!w.deployed ? (
                        <button
                          type="button"
                          className="mt-auto flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium uppercase tracking-[0.05em] bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] transition-colors cursor-pointer"
                          onClick={() => handleDeploy(w._id)}
                        >
                          <Rocket size={14} />
                          <span>Deploy</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleCopy(w)}
                          className={`mt-auto flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                            copied
                              ? "bg-[#D1FF00] text-[#111111]"
                              : "bg-[#111111] hover:bg-[#222222] text-[#F5F5F0] border border-[#333333]"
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
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
