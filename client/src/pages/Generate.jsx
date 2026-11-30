import { ArrowLeft, Sparkles } from "lucide-react";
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
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-hidden">
      {/* Subtle warm atmospheric wash behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-radial from-[#FE4019]/16 via-[#F6894A]/8 to-transparent blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#09090B]/85 border-b border-[#27272A]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              className="p-2 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#171717] transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-base font-semibold tracking-tight text-[#FAFAFA]">
              WebGen<span className="text-[#F6894A]">.ai</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-3">
            Website Generator
          </p>
          <h1 className="font-serif font-normal text-4xl sm:text-5xl leading-[1.03] tracking-[-0.04em] text-[#FAFAFA] mb-4">
            Describe your website,
            <br />
            watch it take shape.
          </h1>
          <p className="text-[#A1A1AA] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Share the purpose, sections, and tone you want. AI will generate a
            complete, responsive site ready to edit and deploy.
          </p>
        </motion.div>

        <div className="rounded-2xl bg-[#171717] border border-[#27272A] p-4 sm:p-5 focus-within:border-[#F6894A]/60 transition-colors">
          <label
            htmlFor="website-prompt"
            className="block text-xs font-medium text-[#A1A1AA] mb-2.5 px-1"
          >
            Your prompt
          </label>
          <textarea
            id="website-prompt"
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            disabled={loading}
            placeholder="e.g. A minimalist dark-themed portfolio for an architectural photographer with a hero section, selected works grid, about bio, and contact form..."
            className="w-full h-48 p-4 rounded-xl bg-[#09090B] border border-[#27272A] text-[#FAFAFA] placeholder-[#A1A1AA]/70 outline-none resize-none text-sm leading-relaxed focus:border-[#3f3f46] disabled:opacity-60"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 pt-4 border-t border-[#27272A]">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
              <Sparkles size={13} className="text-[#F6894A]" />
              Be specific about sections, style, and target audience
            </span>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerateWebsite}
              disabled={!prompt.trim() || loading}
              className={`px-7 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer shrink-0 ${
                prompt.trim() && !loading
                  ? "bg-[#F6894A] hover:bg-[#FE4019] text-[#09090B]"
                  : "bg-[#232323] text-[#A1A1AA] border border-[#27272A] cursor-not-allowed"
              }`}
            >
              {loading ? "Generating..." : "Generate Website"}
            </motion.button>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-[#F6894A] text-center">{error}</p>
        )}

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl bg-[#171717] border border-[#27272A] p-6"
          >
            <div className="flex justify-between mb-2.5 text-xs">
              <span className="text-[#D4D4D4] font-medium">
                {PHASES[phaseIndex]}
              </span>
              <span className="text-[#A1A1AA] font-mono">{progress}%</span>
            </div>

            <div className="h-1.5 w-full bg-[#232323] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#F6894A] to-[#FE4019]"
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.8 }}
              />
            </div>

            <div className="text-center text-xs text-[#A1A1AA] mt-4">
              Estimated time remaining:{" "}
              <span className="text-[#FAFAFA] font-medium">~20–40 seconds</span>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Generate;
