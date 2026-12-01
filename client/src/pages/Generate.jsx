import { ArrowLeft, Sparkles, ArrowUp } from "lucide-react";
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
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c] flex flex-col">
      <header className="sticky top-0 z-40 bg-[#f7f4ed]/90 backdrop-blur-md border-b border-[#eceae4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="p-2 rounded-[6px] text-[#5f5f5d] hover:text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)] transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-[18px] font-semibold tracking-[-0.03em] text-[#1c1c1c]">
              WebGen.ai
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] transition-colors cursor-pointer"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="flex-1 hero-warm-wash px-5 sm:px-8 py-14 sm:py-24">
        <div className="max-w-[780px] mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-[36px] sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.9px] sm:tracking-[-1.2px] text-[#1c1c1c] mb-4">
              Describe your website
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.38] text-[#5f5f5d] max-w-[560px] mx-auto">
              Share the purpose, sections, and aesthetic you have in mind.
              We&apos;ll turn it into a responsive site ready to customize.
            </p>
          </div>

          <div className="rounded-[16px] bg-[#fcfbf8] border border-[#eceae4] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] focus-within:border-[rgba(28,28,28,0.4)] focus-within:shadow-[0px_4px_12px_rgba(0,0,0,0.1)] transition-all">
            <textarea
              id="website-prompt"
              onChange={(e) => setPrompt(e.target.value)}
              value={prompt}
              disabled={loading}
              placeholder="e.g. A warm editorial portfolio for an architectural studio with a featured projects grid, about section, and contact form..."
              className="w-full h-48 bg-transparent text-[16px] leading-[1.5] text-[#1c1c1c] placeholder-[#5f5f5d] outline-none resize-none disabled:opacity-60"
            />

            <div className="mt-4 pt-4 border-t border-[#eceae4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[14px] text-[#5f5f5d]">
                <Sparkles size={14} />
                <span>Include sections, tone, and audience for best results</span>
              </span>

              <button
                type="button"
                onClick={handleGenerateWebsite}
                disabled={!prompt.trim() || loading}
                className={`px-5 py-2.5 text-[14px] font-normal inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer ${
                  prompt.trim() && !loading
                    ? "btn-inset-dark"
                    : "rounded-[6px] bg-[rgba(28,28,28,0.04)] text-[#5f5f5d] border border-[#eceae4] cursor-not-allowed"
                }`}
              >
                <span>{loading ? "Generating..." : "Generate Website"}</span>
                {!loading && <ArrowUp size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-[14px] text-[#1c1c1c] bg-[rgba(28,28,28,0.04)] border border-[rgba(28,28,28,0.4)] rounded-[6px] px-4 py-2.5 text-center">
              {error}
            </p>
          )}

          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-[12px] bg-[#fcfbf8] border border-[#eceae4] p-6"
            >
              <div className="flex justify-between mb-2.5 text-[14px]">
                <span className="text-[#1c1c1c]">{PHASES[phaseIndex]}</span>
                <span className="text-[#5f5f5d]">{progress}%</span>
              </div>

              <div className="h-2 w-full bg-[rgba(28,28,28,0.08)] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#1c1c1c]"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.8 }}
                />
              </div>

              <div className="text-center text-[14px] text-[#5f5f5d] mt-4">
                Estimated time remaining:{" "}
                <span className="text-[#1c1c1c]">~20–40 seconds</span>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Generate;
