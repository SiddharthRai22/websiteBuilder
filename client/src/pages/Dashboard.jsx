import { ArrowLeft, Rocket, Share2, Check, Plus, Coins } from "lucide-react";
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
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
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#09090B]/85 border-b border-[#27272A]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="p-2 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#171717] transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <h1 className="text-base font-semibold tracking-tight text-[#FAFAFA]">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171717] border border-[#27272A] text-xs font-medium text-[#D4D4D4] hover:bg-[#1C1C1C] transition-colors cursor-pointer"
            >
              <Coins size={13} className="text-[#F6894A]" />
              <span>{userData.credits} credits</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F6894A] hover:bg-[#FE4019] text-[#09090B] text-sm font-medium transition-colors cursor-pointer"
              onClick={() => navigate("/generate")}
            >
              <Plus size={15} />
              <span>New Website</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-10 pb-8 border-b border-[#27272A] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Welcome Back
            </p>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.04em] text-[#FAFAFA]">
              {userData.name}
            </h2>
          </div>
          {websites && (
            <p className="text-sm text-[#A1A1AA]">
              {websites.length}{" "}
              {websites.length === 1 ? "project" : "projects"}
            </p>
          )}
        </motion.div>

        {loading && (
          <div className="py-24 text-center text-sm text-[#A1A1AA]">
            Loading your websites...
          </div>
        )}

        {error && !loading && (
          <div className="py-24 text-center text-sm text-[#F6894A]">
            {error}
          </div>
        )}

        {!loading && !error && websites?.length == 0 && (
          <div className="rounded-2xl bg-[#171717] border border-[#27272A] p-12 text-center max-w-lg mx-auto my-12">
            <h3 className="font-serif font-normal text-2xl tracking-[-0.03em] text-[#FAFAFA] mb-2">
              No websites yet
            </h3>
            <p className="text-sm text-[#A1A1AA] mb-6">
              Describe your first idea and let AI generate a complete,
              responsive site in seconds.
            </p>
            <button
              type="button"
              onClick={() => navigate("/generate")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F6894A] hover:bg-[#FE4019] text-[#09090B] text-sm font-medium transition-colors cursor-pointer"
            >
              <Plus size={16} />
              <span>Create your first website</span>
            </button>
          </div>
        )}

        {!loading && !error && websites?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((w, i) => {
              const copied = copiedId === w._id;
              return (
                <motion.div
                  key={w._id || i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl bg-[#171717] border border-[#27272A] hover:border-[#3f3f46] transition-colors flex flex-col overflow-hidden"
                >
                  <div
                    className="relative h-44 bg-[#09090B] cursor-pointer overflow-hidden border-b border-[#27272A]"
                    onClick={() => navigate(`/editor/${w._id}`)}
                  >
                    <iframe
                      title={w.title}
                      srcDoc={w.latestCode}
                      scrolling="no"
                      className="absolute inset-0 w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
                  </div>

                  <div className="p-5 flex flex-col gap-4 flex-1">
                    <div
                      className="cursor-pointer"
                      onClick={() => navigate(`/editor/${w._id}`)}
                    >
                      <h3 className="text-base font-medium text-[#FAFAFA] line-clamp-1 mb-1">
                        {w.title}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">
                        Last updated{" "}
                        {new Date(w.updatedAt).toLocaleDateString()}
                      </p>
                    </div>

                    {!w.deployed ? (
                      <button
                        type="button"
                        className="mt-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#F6894A] hover:bg-[#FE4019] text-[#09090B] transition-colors cursor-pointer"
                        onClick={() => handleDeploy(w._id)}
                      >
                        <Rocket size={15} />
                        <span>Deploy</span>
                      </button>
                    ) : (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleCopy(w)}
                        className={`mt-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                          copied
                            ? "bg-[#00C950]/15 text-[#00C950] border border-[#00C950]/30"
                            : "bg-[#232323] hover:bg-[#2c2c30] text-[#FAFAFA] border border-[#27272A]"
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
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
