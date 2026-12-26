import { ArrowLeft, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";
import BrandMark from "../components/BrandMark";
import "./Generate.css";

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
  const reducedMotion = useReducedMotion();
  const { userData } = useSelector((state) => state.user);
  const userName = userData?.name?.trim();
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
    <div className="generate-page">
      <header className="generate-header">
        <div className="generate-header-inner">
          <div className="generate-brand">
            <button
              type="button"
              aria-label="Back to home"
              className="generate-back"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <BrandMark size={28} />
            <span className="generate-brand-name">
              WebGen.ai
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="generate-dashboard"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="generate-main">
        <div className="generate-workspace">
          <div className="generate-greeting">
            <h1>
              <span className="generate-greeting-line">
                Hey {userName ? <span className="generate-user-name">{userName}</span> : "there"},
              </span>
              <span>What would you like to create today?</span>
            </h1>
          </div>

          <div className="generate-composer">
            <textarea
              id="website-prompt"
              aria-label="Website prompt"
              onChange={(e) => setPrompt(e.target.value)}
              value={prompt}
              disabled={loading}
              placeholder="Type your prompt and let AI turn it into a website...."
              className="generate-prompt"
            />

            <div className="generate-composer-footer">
              <span className="generate-hint">
                <Sparkles size={14} />
                <span>Include sections, tone, and audience for best results</span>
              </span>

              <button
                type="button"
                onClick={handleGenerateWebsite}
                disabled={!prompt.trim() || loading}
                className="generate-submit"
              >
                <Sparkles size={18} fill="currentColor" />
                <span>{loading ? "Generating..." : "Generate"}</span>
              </button>
            </div>
          </div>

          {error && (
            <p className="generate-error">
              {error}
            </p>
          )}

          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="generate-progress"
            >
              <div className="generate-progress-label" style={reducedMotion ? undefined : { perspective: "1000px" }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={phaseIndex}
                    className="generate-flux-label"
                    style={{ transformStyle: "preserve-3d" }}
                    initial={reducedMotion ? false : { opacity: 0, z: -380, scale: 0.65, filter: "blur(14px)" }}
                    animate={{ opacity: [0, 1, 1, 1], z: [-380, 60, -8, 0], scale: [0.65, 1.08, 0.985, 1], filter: ["blur(14px)", "blur(0px)", "blur(0px)", "blur(0px)"] }}
                    exit={reducedMotion ? undefined : { opacity: 0, z: 220, scale: 1.35, filter: "blur(10px)", transition: { duration: 0.45, ease: [0.7, 0, 0.84, 0] } }}
                    transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {reducedMotion ? PHASES[phaseIndex] : PHASES[phaseIndex].split(" ").map((word, wordIndex) => (
                      <span className="generate-flux-word" key={wordIndex}>
                        {word.split("").map((char, index) => (
                          <motion.span key={index} initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.18 + (PHASES[phaseIndex].split(" ").slice(0, wordIndex).join(" ").length + (wordIndex ? 1 : 0) + index) * 0.035 }}>
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="generate-progress-track" role="progressbar" aria-label="Website generation" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                <motion.div
                  className="generate-progress-bar"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: [0.22, 1, 0.36, 1], duration: reducedMotion ? 0 : 0.55 }}
                >
                  {!reducedMotion && <span className="generate-progress-sheen" aria-hidden="true" />}
                </motion.div>
              </div>
              <div className="generate-progress-percent">{progress}%</div>

              <div className="generate-progress-time">
                Estimated time remaining:{" "}
                <span>~20–40 seconds</span>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Generate;
