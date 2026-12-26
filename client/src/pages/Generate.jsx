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
              <div className="generate-progress-label">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={phaseIndex}
                    initial={reducedMotion ? false : { opacity: 0, y: 4, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reducedMotion ? undefined : { opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: reducedMotion ? 0 : 0.22 }}
                  >
                    {PHASES[phaseIndex]}
                  </motion.span>
                </AnimatePresence>
                <span>{progress}%</span>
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
