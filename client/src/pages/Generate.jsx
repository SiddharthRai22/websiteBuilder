import { ArrowLeft, ArrowUpRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import axios from "axios";
import { serverUrl } from "../App";

const PHASES = [
  "Analyzing your idea...",
  "Planning layout and structure...",
  "Generating HTML and CSS...",
  "Adding animations and interactions...",
  "Optimizing responsiveness...",
  "Running final quality checks...",
];

const Generate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [prompt, setPrompt] = useState(location.state?.initialPrompt || "");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [error, setError] = useState("");

  const handleGenerateWebsite = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await axios.post(
        `${serverUrl}/api/website/generate`,
        { prompt },
        { withCredentials: true },
      );
      setProgress(100);
      setLoading(false);
      navigate(`/editor/${result.data.websiteId}`);
    } catch (error) {
      setLoading(false);
      setError(error.response?.data?.message || "Something went wrong");
      console.log(error);
    }
  };

  useEffect(() => {
    if (!loading) {
      setPhaseIndex(0);
      setProgress(0);
      return;
    }

    let value = 0;
    let phase = 0;

    const interval = setInterval(() => {
      const increment =
        value < 20
          ? Math.random() * 1.5
          : value < 60
            ? Math.random() * 1.2
            : Math.random() * 0.6;
      value += increment;
      if (value >= 93) value = 93;

      phase = Math.min(
        Math.floor((value / 100) * PHASES.length),
        PHASES.length - 1,
      );

      setProgress(Math.floor(value));
      setPhaseIndex(phase);
    }, 1200);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-[#F5F5F0] text-[#111111] overflow-hidden">
      {/* Subtle curved wind-tunnel lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-16 w-full opacity-20"
      >
        <path
          d="M-100 340 C 320 90, 740 460, 1540 120"
          stroke="#555555"
          strokeWidth="1.25"
        />
      </svg>

      <header className="sticky top-0 z-40 bg-[#F5F5F0]/95 backdrop-blur-sm border-b border-[#111111]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="p-2 rounded-xl text-[#555555] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <span className="font-[var(--font-display)] font-bold text-xl tracking-[-0.03em] text-[#111111]">
              WebGen.ai
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="text-xs uppercase tracking-[0.05em] text-[#555555] hover:text-[#111111] transition-colors cursor-pointer"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.05em] text-[#555555] block mb-3">
              01 / New Build
            </span>
            <h1 className="font-[var(--font-display)] font-bold text-5xl sm:text-[4rem] leading-[0.95] tracking-[-0.02em] text-[#111111]">
              Describe your website.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base font-light text-[#555555] leading-[1.5]">
              Share the sections, style, and purpose. AI will generate a
              complete, responsive site ready for your studio.
            </p>
          </div>
        </div>

        {/* Dark Charcoal Prompt Box */}
        <div className="rounded-2xl bg-[#1A1A1A] border border-[#333333] p-5 sm:p-7 text-[#F5F5F0]">
          <label
            htmlFor="website-prompt"
            className="block text-xs uppercase tracking-[0.05em] text-[#D1FF00] mb-3"
          >
            Website Prompt
          </label>
          <textarea
            id="website-prompt"
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            disabled={loading}
            placeholder="e.g. A minimalist dark-themed portfolio for an architectural photographer with a hero section, selected works grid, about bio, and contact form..."
            className="w-full h-52 p-4 rounded-xl bg-[#111111] border border-[#333333] text-[#F5F5F0] placeholder-[#555555] outline-none resize-none text-sm font-light leading-[1.5] focus:border-[#D1FF00] disabled:opacity-60 transition-colors"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-5 border-t border-[#333333]">
            <span className="text-xs uppercase tracking-[0.05em] text-[#A1A1AA]">
              Be specific about sections, layout, and tone
            </span>

            <button
              type="button"
              onClick={handleGenerateWebsite}
              disabled={!prompt.trim() || loading}
              className={`px-7 py-3.5 rounded-xl text-xs font-medium uppercase tracking-[0.05em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 ${
                prompt.trim() && !loading
                  ? "bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111]"
                  : "bg-[#111111] text-[#555555] border border-[#333333] cursor-not-allowed"
              }`}
            >
              <span>{loading ? "Generating..." : "Generate Website"}</span>
              {!loading && <ArrowUpRight size={15} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-xs uppercase tracking-[0.05em] text-[#111111] bg-[#D1FF00] px-4 py-2.5 rounded-xl w-fit">
            {error}
          </p>
        )}

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl bg-[#111111] border border-[#333333] p-6 text-[#F5F5F0]"
          >
            <div className="flex justify-between mb-3 text-xs uppercase tracking-[0.05em]">
              <span className="text-[#D1FF00]">{PHASES[phaseIndex]}</span>
              <span className="text-[#F5F5F0] font-mono">{progress}%</span>
            </div>

            <div className="h-2 w-full bg-[#1A1A1A] rounded-xl overflow-hidden border border-[#333333]">
              <motion.div
                className="h-full bg-[#D1FF00]"
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.8 }}
              />
            </div>

            <div className="text-xs font-light text-[#A1A1AA] mt-4">
              Estimated time remaining:{" "}
              <span className="text-[#F5F5F0]">~20–40 seconds</span>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Generate;
