import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion as Motion } from "motion/react";
import axios from "axios";
import { serverUrl } from "../config";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";

const PHASES = [
  "Analyzing your idea...",
  "Planning layout and structure...",
  "Generating HTML and CSS...",
  "Adding animations and interactions...",
  "Optimizing responsiveness...",
  "Running final quality checks...",
];

const QUICK_IDEAS = [
  {
    label: "Boutique architecture studio",
    text: "Create a website for a boutique architecture studio with featured residential projects, studio philosophy, services, and a consultation booking form.",
  },
  {
    label: "Specialty coffee roastery",
    text: "Build a specialty coffee roastery site featuring seasonal single-origin roasts, brew guides, cafe locations, and a wholesale inquiry form.",
  },
  {
    label: "B2B analytics product",
    text: "Design a product landing page for an operations analytics platform with workflow overview, customer outcomes, pricing tiers, and demo request form.",
  },
];

const Generate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  const [prompt, setPrompt] = useState(location.state?.initialPrompt || "");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [error, setError] = useState("");

  const handleGenerateWebsite = async () => {
    if (!prompt.trim() || loading) return;
    setError("");
    setProgress(4);
    setPhaseIndex(0);
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/website/generate`,
        { prompt },
        { withCredentials: true }
      );
      setProgress(100);
      if (typeof result.data.remainingCredits === "number" && userData) {
        dispatch(
          setUserData({ ...userData, credits: result.data.remainingCredits })
        );
      }
      setLoading(false);
      navigate(`/editor/${result.data.websiteId}`);
    } catch (err) {
      setLoading(false);
      setProgress(0);
      setPhaseIndex(0);
      setError(err.response?.data?.message || "Something went wrong");
      console.log(err);
    }
  };

  useEffect(() => {
    if (!loading) return;

    let value = 4;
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
        PHASES.length - 1
      );

      setProgress(Math.floor(value));
      setPhaseIndex(phase);
    }, 1200);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c]">
      <header className="sticky top-0 z-40 bg-[#f7f4ed]/90 backdrop-blur-md border-b border-[#eceae4]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to dashboard"
              className="w-9 h-9 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-lg font-semibold tracking-[-0.02em] text-[#1c1c1c]"
            >
              WebGen.ai
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#5f5f5d] tabular-nums">
            50 credits per site ·{" "}
            <span className="text-[#1c1c1c] font-semibold">
              {userData?.credits ?? 0}
            </span>{" "}
            available
          </p>
        </div>
      </header>

      <main className="hero-warm-wash min-h-[calc(100vh-64px)]">
        <div className="max-w-[780px] mx-auto px-6 py-16 md:py-20">
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10"
          >
            <h1 className="text-[36px] md:text-[48px] font-semibold leading-[1.06] tracking-[-1.2px] text-[#1c1c1c] text-balance">
              Describe the website you want to build
            </h1>
            <p className="mt-4 text-[18px] leading-[1.38] text-[#5f5f5d]">
              Include your audience, pages, visual mood, and key calls to action. We will generate a complete responsive site you can edit live.
            </p>
          </Motion.div>

          <div className="rounded-[16px] bg-[#f7f4ed] border border-[#eceae4] p-5 sm:p-6">
            <label
              htmlFor="generate-prompt"
              className="block text-sm font-semibold text-[#1c1c1c] mb-3"
            >
              Project brief
            </label>

            <textarea
              id="generate-prompt"
              onChange={(e) => setPrompt(e.target.value)}
              value={prompt}
              disabled={loading}
              placeholder="Describe your website in detail..."
              className="warm-input w-full h-52 p-4 rounded-[10px] text-[15px] leading-[1.6] resize-none disabled:opacity-70"
            />

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#5f5f5d] mr-1">Try:</span>
              {QUICK_IDEAS.map((idea) => (
                <button
                  key={idea.label}
                  type="button"
                  disabled={loading}
                  onClick={() => setPrompt(idea.text)}
                  className="rounded-full border border-[#eceae4] bg-[#f7f4ed] px-3 py-1.5 text-xs text-[#5f5f5d] hover:text-[#1c1c1c] hover:border-[#1c1c1c]/35 transition whitespace-nowrap disabled:opacity-50"
                >
                  {idea.label}
                </button>
              ))}
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-800 bg-red-50 border border-red-200 rounded-[6px] px-4 py-2.5">
                {error}
              </p>
            )}

            <div className="mt-6 pt-5 border-t border-[#eceae4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#5f5f5d]">
                Generates single-file HTML5, CSS3, and vanilla JavaScript.
              </p>

              <button
                type="button"
                onClick={handleGenerateWebsite}
                disabled={!prompt.trim() || loading}
                className="btn-dark inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-normal whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <span>{loading ? "Generating..." : "Generate Website"}</span>
                {!loading && <ArrowRight size={15} />}
              </button>
            </div>
          </div>

          {loading && (
            <Motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-8 rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] p-6"
            >
              <div className="flex justify-between items-center mb-3 text-sm">
                <span className="text-[#1c1c1c] font-normal">
                  {PHASES[phaseIndex]}
                </span>
                <span className="text-[#5f5f5d] tabular-nums">{progress}%</span>
              </div>

              <div className="h-2 w-full bg-[#eceae4] rounded-full overflow-hidden">
                <Motion.div
                  className="h-full bg-[#1c1c1c]"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.6 }}
                />
              </div>

              <p className="text-xs text-[#5f5f5d] mt-3 tabular-nums">
                Estimated time remaining: ~20–40 seconds
              </p>
            </Motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Generate;
