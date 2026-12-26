import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LoginModal from "../components/LoginModal";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowUp,
  Coins,
  Menu,
  Sparkles,
  X,
  Layout,
  Smartphone,
  Rocket,
} from "lucide-react";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import BrandMark from "../components/BrandMark";
import { ConceptGallery, HeroScatter, StudioShowcase } from "../components/HomeVisuals";

const EXAMPLE_PROMPTS = [
  "Editorial architecture portfolio",
  "Specialty coffee roastery",
  "SaaS analytics landing page",
  "Personal designer journal",
];

const STATS = [
  { value: "< 30s", label: "From prompt to live HTML" },
  { value: "3x", label: "Responsive breakpoints included" },
  { value: "100%", label: "Editable code & instant deploy" },
];

const Home = () => {
  const highlights = [
    {
      icon: Sparkles,
      title: "AI Generated Code",
      desc: "WebGen.ai writes clean, structured HTML and CSS automatically from your description.",
    },
    {
      icon: Smartphone,
      title: "Fully Responsive Layouts",
      desc: "Your website adapts seamlessly across mobile, tablet, and desktop viewports.",
    },
    {
      icon: Rocket,
      title: "Production Ready Output",
      desc: "Refine your site in the live studio and publish a shareable URL in one click.",
    },
  ];

  const [openLogin, setOpenLogin] = useState(false);
  const loginTrigger = useRef(null);
  const { userData } = useSelector((state) => state.user);
  const [openProfile, setOpenProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [websites, setWebsites] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState("");
  const [selectedChip, setSelectedChip] = useState(null);
  const [responsiveMode, setResponsiveMode] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const openAuth = () => {
    loginTrigger.current = document.activeElement;
    setOpenLogin(true);
  };

  const closeAuth = useCallback(() => {
    setOpenLogin(false);
    requestAnimationFrame(() => {
      if (loginTrigger.current?.isConnected) {
        loginTrigger.current.focus({ preventScroll: true });
      }
    });
  }, []);

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      setOpenProfile(false);
      setMobileMenuOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!userData) return;

    const handleGetAllWebsites = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-all`, {
          withCredentials: true,
        });
        setWebsites(result.data || []);
      } catch (error) {
        console.log(error);
      }
    };
    handleGetAllWebsites();
  }, [userData]);

  const handlePromptAction = (e) => {
    e?.preventDefault();
    if (!userData) {
      openAuth();
      return;
    }
    navigate("/generate", {
      state: heroPrompt.trim() ? { initialPrompt: heroPrompt.trim() } : undefined,
    });
  };

  return (
    <>
    <div className="min-h-screen bg-[#faf8fd] text-obsidian flex flex-col" inert={Boolean(openLogin)}>
      {/* Sticky Navigation on Cream */}
      <header className="home-nav sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex items-center gap-2 cursor-pointer text-left"
            >
              <BrandMark size={32} />
              <span className="text-[18px] font-semibold tracking-[-0.03em] text-obsidian">
                WebGen.ai
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-6">
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="text-[16px] font-normal text-obsidian hover:opacity-70 transition-opacity cursor-pointer"
              >
                Pricing
              </button>
              {userData && (
                <button
                  type="button"
                  onClick={() => navigate("/dashboard")}
                  className="text-[16px] font-normal text-obsidian hover:opacity-70 transition-opacity cursor-pointer"
                >
                  Dashboard
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {userData && (
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-bone border border-[#eaebee] text-[14px] font-normal text-obsidian hover:border-[rgba(0,0,0,0.4)] transition-colors cursor-pointer"
              >
                <Coins size={14} className="text-[#666666]" />
                <span>{userData.credits} credits</span>
              </button>
            )}

            {!userData ? (
              <div className="hidden md:flex items-center gap-3">
                <button
                  type="button"
                  onClick={openAuth}
                  className="btn-ghost-warm px-4 py-2 text-[14px] font-normal cursor-pointer"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={openAuth}
                  className="btn-inset-dark px-4 py-2 text-[14px] font-normal cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            ) : (
              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setOpenProfile(!openProfile)}
                  className="flex items-center gap-2 rounded-[8px] p-0.5 hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer"
                  aria-label="Account menu"
                >
                  <img
                    src={
                      userData?.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        userData.name || "User",
                      )}`
                    }
                    alt={userData?.name || "Profile"}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-[8px] border border-[#eaebee] object-cover"
                  />
                </button>

                <AnimatePresence>
                  {openProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-60 rounded-[8px] bg-[#faf8fd] border border-[#eaebee] shadow-control overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-[#eaebee]">
                        <p className="text-[14px] font-semibold text-obsidian truncate">
                          {userData.name}
                        </p>
                        <p className="text-[12px] text-[#666666] truncate">
                          {userData.email}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/dashboard");
                        }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-obsidian hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer"
                      >
                        Dashboard
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/generate");
                        }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-obsidian hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer"
                      >
                        New Website
                      </button>
                      <button
                        type="button"
                        onClick={handleLogOut}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#666666] hover:text-obsidian hover:bg-[rgba(0,0,0,0.04)] border-t border-[#eaebee] transition-colors cursor-pointer"
                      >
                        Log Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Mobile Hamburger Button (6px radius) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-[8px] border border-[rgba(0,0,0,0.4)] text-obsidian hover:bg-[rgba(0,0,0,0.04)] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-[#eaebee] bg-[#faf8fd]"
            >
              <div className="px-5 py-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/pricing");
                  }}
                  className="text-left py-2 text-[16px] text-obsidian cursor-pointer"
                >
                  Pricing
                </button>
                {userData ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate("/dashboard");
                      }}
                      className="text-left py-2 text-[16px] text-obsidian cursor-pointer"
                    >
                      Dashboard
                    </button>
                    <div className="flex items-center justify-between py-2 text-[14px] text-[#666666] border-t border-[#eaebee]">
                      <span>Available Credits</span>
                      <span className="text-obsidian font-semibold">
                        {userData.credits}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogOut}
                      className="btn-ghost-warm w-full py-2.5 text-[14px] cursor-pointer"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 pt-2 border-t border-[#eaebee]">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openAuth();
                      }}
                      className="btn-inset-dark w-full py-2.5 text-[14px] cursor-pointer"
                    >
                      Get Started
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Website builder introduction */}
      <section className="home-hero px-5 sm:px-8">
        <HeroScatter />
        <div className="relative max-w-[880px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="hero-eyebrow">AI Website Studio</div>
            <h1 className="text-obsidian">
              Build something you love,
              <br />
              just by describing it.
            </h1>

            <p className="mt-5 max-w-[580px] mx-auto text-[16px] sm:text-[18px] font-normal leading-[1.55] text-slate">
              Share your vision, and let AI craft a modern, responsive website
              ready to refine in the editor and launch.
            </p>
          </motion.div>

          {/* AI Chat Input Box */}
          <motion.form
            onSubmit={handlePromptAction}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-10 max-w-[740px] mx-auto text-left"
          >
            <div className="hero-composer">
              <textarea
                rows={3}
                value={heroPrompt}
                onChange={(e) => {
                  setHeroPrompt(e.target.value);
                  setSelectedChip(null);
                }}
                placeholder="Ask WebGen.ai to create a website for..."
                className="w-full bg-transparent text-[16px] leading-[1.5] text-obsidian placeholder-[#666666] outline-none resize-none"
              />

              <div className="mt-3 pt-3 border-t border-[#eaebee] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setResponsiveMode(!responsiveMode)}
                    className={`btn-pill-warm px-3 py-1.5 text-[13px] inline-flex items-center gap-1.5 cursor-pointer ${
                      responsiveMode ? "opacity-90" : "opacity-50"
                    }`}
                  >
                    <Layout size={13} />
                    <span>Responsive</span>
                  </button>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-bone text-[13px] text-[#666666]">
                    <Sparkles size={13} />
                    <span>Instant HTML & CSS</span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="btn-inset-dark px-4 py-2 text-[14px] font-normal inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{userData ? "Start Building" : "Get Started"}</span>
                    <ArrowUp size={15} />
                  </button>
                </div>
              </div>
            </div>
          </motion.form>

          {/* Suggestion Pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 max-w-[740px] mx-auto"
          >
            {EXAMPLE_PROMPTS.map((example, idx) => {
              const isSelected = selectedChip === idx;
              return (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setSelectedChip(idx);
                    setHeroPrompt(example);
                  }}
                  className={`suggestion-chip px-3.5 py-1.5 text-[14px] border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-carbon text-[#ffffff] border-carbon"
                      : "bg-[#faf8fd] text-[#666666] border-[#eaebee] hover:text-obsidian hover:bg-[rgba(0,0,0,0.04)]"
                  }`}
                >
                  {example}
                </button>
              );
            })}
          </motion.div>

          {userData && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="btn-ghost-warm px-4 py-2 text-[14px] font-normal cursor-pointer"
              >
                Open Dashboard
              </button>
            </div>
          )}
        </div>
      </section>

      {!userData && <StudioShowcase />}

      {/* Stats Bar & Feature Cards (Logged Out View) */}
      {!userData && (
        <>
          <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 border-t border-[#eaebee]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-[40px] sm:text-[48px] font-semibold leading-none tracking-[-1.2px] text-obsidian">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-[16px] font-normal text-[#666666]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-[640px] mb-12">
              <h2 className="text-[36px] sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.9px] sm:tracking-[-1.2px] text-obsidian">
                Crafted for speed, built to feel human.
              </h2>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.38] text-[#666666]">
                Go from a single sentence to a live, responsive site without
                wrestling with boilerplate.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <div
                    key={h.title}
                    className="feature-card p-6 transition-colors"
                  >
                    <div className="feature-icon mb-5">
                      <Icon size={16} />
                    </div>
                    <h3 className="text-[20px] font-semibold leading-[1.25] text-obsidian mb-2">
                      {h.title}
                    </h3>
                    <p className="text-[14px] font-normal leading-[1.5] text-[#666666]">
                      {h.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
          <ConceptGallery />
        </>
      )}

      {/* Template / User Websites Gallery (Logged In View) */}
      {userData && websites?.length > 0 && (
        <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[#eaebee]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-[32px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.9px] text-obsidian">
                Your Websites
              </h2>
              <p className="mt-1.5 text-[16px] text-[#666666]">
                Pick up right where you left off in the live editor.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="text-[16px] font-normal text-obsidian underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer self-start sm:self-auto"
            >
              View all projects
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websites.slice(0, 3).map((w) => (
              <div
                key={w._id}
                onClick={() => navigate(`/editor/${w._id}`)}
                className="project-card group cursor-pointer overflow-hidden transition-colors"
              >
                <div className="relative h-44 bg-[#ffffff] overflow-hidden border-b border-[#eaebee]">
                  <iframe
                    title={w.title}
                    srcDoc={w.latestCode}
                    scrolling="no"
                    className="w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[20px] font-normal leading-[1.25] text-obsidian line-clamp-1 mb-1">
                    {w.title}
                  </h3>
                  <p className="text-[14px] text-[#666666]">
                    Last updated {new Date(w.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer Container with Warm Wash */}
      <footer className="mt-auto max-w-[1200px] w-full mx-auto px-5 sm:px-8 pb-10 pt-8">
        <div className="rounded-[8px] border border-[#eaebee] footer-warm-wash p-8 sm:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 pb-8 border-b border-[#eaebee]">
            <div className="sm:col-span-6">
              <div className="flex items-center gap-2 mb-3">
                <BrandMark size={30} />
                <span className="text-[18px] font-semibold tracking-[-0.03em] text-obsidian">
                  WebGen.ai
                </span>
              </div>
              <p className="text-[14px] text-[#666666] max-w-xs leading-[1.5]">
                Turn ideas into responsive, production-ready websites with AI.
              </p>
            </div>

            <div className="sm:col-span-3 flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-obsidian mb-1">
                Product
              </span>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-left text-[14px] text-[#666666] hover:text-obsidian underline underline-offset-4 cursor-pointer w-fit"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="text-left text-[14px] text-[#666666] hover:text-obsidian underline underline-offset-4 cursor-pointer w-fit"
              >
                Pricing
              </button>
            </div>

            <div className="sm:col-span-3 flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-obsidian mb-1">
                Workspace
              </span>
              <button
                type="button"
                onClick={() =>
                  userData ? navigate("/dashboard") : openAuth()
                }
                className="text-left text-[14px] text-[#666666] hover:text-obsidian underline underline-offset-4 cursor-pointer w-fit"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() =>
                  userData ? navigate("/generate") : openAuth()
                }
                className="text-left text-[14px] text-[#666666] hover:text-obsidian underline underline-offset-4 cursor-pointer w-fit"
              >
                New Website
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-[#666666]">
            <span>
              &copy; {new Date().getFullYear()} WebGen.ai. All rights reserved.
            </span>
            <span>Designed for effortless creation.</span>
          </div>
        </div>
      </footer>

    </div>
    {openLogin && <LoginModal open onClose={closeAuth} />}
    </>
  );
};

export default Home;
