import React, { useEffect, useState } from "react";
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
  const { userData } = useSelector((state) => state.user);
  const [openProfile, setOpenProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [websites, setWebsites] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState("");
  const [selectedChip, setSelectedChip] = useState(null);
  const [responsiveMode, setResponsiveMode] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
      setOpenLogin(true);
      return;
    }
    navigate("/generate", {
      state: heroPrompt.trim() ? { initialPrompt: heroPrompt.trim() } : undefined,
    });
  };

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c] flex flex-col">
      {/* Sticky Navigation on Cream */}
      <header className="sticky top-0 z-50 bg-[#f7f4ed]/90 backdrop-blur-md border-b border-[#eceae4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex items-center gap-2 cursor-pointer text-left"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#1c1c1c] inline-block" />
              <span className="text-[18px] font-semibold tracking-[-0.03em] text-[#1c1c1c]">
                WebGen.ai
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-6">
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="text-[16px] font-normal text-[#1c1c1c] hover:opacity-70 transition-opacity cursor-pointer"
              >
                Pricing
              </button>
              {userData && (
                <button
                  type="button"
                  onClick={() => navigate("/dashboard")}
                  className="text-[16px] font-normal text-[#1c1c1c] hover:opacity-70 transition-opacity cursor-pointer"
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
                className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(28,28,28,0.04)] border border-[#eceae4] text-[14px] font-normal text-[#1c1c1c] hover:border-[rgba(28,28,28,0.4)] transition-colors cursor-pointer"
              >
                <Coins size={14} className="text-[#5f5f5d]" />
                <span>{userData.credits} credits</span>
              </button>
            )}

            {!userData ? (
              <div className="hidden md:flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setOpenLogin(true)}
                  className="btn-ghost-warm px-4 py-2 text-[14px] font-normal cursor-pointer"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => setOpenLogin(true)}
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
                  className="flex items-center gap-2 rounded-[6px] p-0.5 hover:bg-[rgba(28,28,28,0.04)] transition-colors cursor-pointer"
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
                    className="w-8 h-8 rounded-[6px] border border-[#eceae4] object-cover"
                  />
                </button>

                <AnimatePresence>
                  {openProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-60 rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] shadow-[0px_4px_12px_rgba(0,0,0,0.1)] overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-[#eceae4]">
                        <p className="text-[14px] font-semibold text-[#1c1c1c] truncate">
                          {userData.name}
                        </p>
                        <p className="text-[12px] text-[#5f5f5d] truncate">
                          {userData.email}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/dashboard");
                        }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)] transition-colors cursor-pointer"
                      >
                        Dashboard
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/generate");
                        }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)] transition-colors cursor-pointer"
                      >
                        New Website
                      </button>
                      <button
                        type="button"
                        onClick={handleLogOut}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)] border-t border-[#eceae4] transition-colors cursor-pointer"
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
              className="md:hidden p-2 rounded-[6px] border border-[rgba(28,28,28,0.4)] text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)] cursor-pointer"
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
              className="md:hidden overflow-hidden border-t border-[#eceae4] bg-[#f7f4ed]"
            >
              <div className="px-5 py-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/pricing");
                  }}
                  className="text-left py-2 text-[16px] text-[#1c1c1c] cursor-pointer"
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
                      className="text-left py-2 text-[16px] text-[#1c1c1c] cursor-pointer"
                    >
                      Dashboard
                    </button>
                    <div className="flex items-center justify-between py-2 text-[14px] text-[#5f5f5d] border-t border-[#eceae4]">
                      <span>Available Credits</span>
                      <span className="text-[#1c1c1c] font-semibold">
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
                  <div className="flex flex-col gap-2 pt-2 border-t border-[#eceae4]">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setOpenLogin(true);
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

      {/* Centered Single-Column Hero with Soft Atmospheric Wash */}
      <section className="relative hero-warm-wash pt-20 pb-24 sm:pt-28 sm:pb-32 px-5 sm:px-8">
        <div className="max-w-[880px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h1 className="text-[36px] sm:text-[48px] md:text-[60px] font-semibold leading-[1.05] tracking-[-0.9px] sm:tracking-[-1.2px] md:tracking-[-1.5px] text-[#1c1c1c]">
              Build something you love,
              <br />
              just by describing it.
            </h1>

            <p className="mt-5 max-w-[580px] mx-auto text-[16px] sm:text-[18px] font-normal leading-[1.38] text-[#5f5f5d]">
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
            <div className="rounded-[16px] bg-[#fcfbf8] border border-[#eceae4] p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] focus-within:border-[rgba(28,28,28,0.4)] focus-within:shadow-[0px_4px_12px_rgba(0,0,0,0.1)] transition-all">
              <textarea
                rows={3}
                value={heroPrompt}
                onChange={(e) => {
                  setHeroPrompt(e.target.value);
                  setSelectedChip(null);
                }}
                placeholder="Ask WebGen.ai to create a website for..."
                className="w-full bg-transparent text-[16px] leading-[1.5] text-[#1c1c1c] placeholder-[#5f5f5d] outline-none resize-none"
              />

              <div className="mt-3 pt-3 border-t border-[#eceae4] flex items-center justify-between gap-3">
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
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[rgba(28,28,28,0.04)] text-[13px] text-[#5f5f5d]">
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
                  className={`px-3.5 py-1.5 rounded-full text-[14px] font-normal border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#1c1c1c] text-[#fcfbf8] border-[#1c1c1c]"
                      : "bg-[#f7f4ed] text-[#5f5f5d] border-[#eceae4] hover:text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)]"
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

      {/* Stats Bar & Feature Cards (Logged Out View) */}
      {!userData && (
        <>
          <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 border-t border-[#eceae4]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-[40px] sm:text-[48px] font-semibold leading-none tracking-[-1.2px] text-[#1c1c1c]">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-[16px] font-normal text-[#5f5f5d]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-[640px] mb-12">
              <h2 className="text-[36px] sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.9px] sm:tracking-[-1.2px] text-[#1c1c1c]">
                Crafted for speed, built to feel human.
              </h2>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.38] text-[#5f5f5d]">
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
                    className="rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] p-6 transition-colors hover:border-[rgba(28,28,28,0.4)]"
                  >
                    <div className="w-9 h-9 rounded-full bg-[rgba(28,28,28,0.04)] border border-[#eceae4] flex items-center justify-center text-[#1c1c1c] mb-5">
                      <Icon size={16} />
                    </div>
                    <h3 className="text-[20px] font-normal leading-[1.25] text-[#1c1c1c] mb-2">
                      {h.title}
                    </h3>
                    <p className="text-[14px] font-normal leading-[1.5] text-[#5f5f5d]">
                      {h.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Template / User Websites Gallery (Logged In View) */}
      {userData && websites?.length > 0 && (
        <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[#eceae4]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-[32px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.9px] text-[#1c1c1c]">
                Your Websites
              </h2>
              <p className="mt-1.5 text-[16px] text-[#5f5f5d]">
                Pick up right where you left off in the live editor.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="text-[16px] font-normal text-[#1c1c1c] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer self-start sm:self-auto"
            >
              View all projects
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websites.slice(0, 3).map((w) => (
              <div
                key={w._id}
                onClick={() => navigate(`/editor/${w._id}`)}
                className="group cursor-pointer rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] hover:border-[rgba(28,28,28,0.4)] overflow-hidden transition-colors"
              >
                <div className="relative h-44 bg-[#fcfbf8] overflow-hidden border-b border-[#eceae4]">
                  <iframe
                    title={w.title}
                    srcDoc={w.latestCode}
                    scrolling="no"
                    className="w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[20px] font-normal leading-[1.25] text-[#1c1c1c] line-clamp-1 mb-1">
                    {w.title}
                  </h3>
                  <p className="text-[14px] text-[#5f5f5d]">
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
        <div className="rounded-[16px] border border-[#eceae4] footer-warm-wash p-8 sm:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 pb-8 border-b border-[#eceae4]">
            <div className="sm:col-span-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1c1c1c] inline-block" />
                <span className="text-[18px] font-semibold tracking-[-0.03em] text-[#1c1c1c]">
                  WebGen.ai
                </span>
              </div>
              <p className="text-[14px] text-[#5f5f5d] max-w-xs leading-[1.5]">
                Turn ideas into responsive, production-ready websites with AI.
              </p>
            </div>

            <div className="sm:col-span-3 flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-[#1c1c1c] mb-1">
                Product
              </span>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-left text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] underline underline-offset-4 cursor-pointer w-fit"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="text-left text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] underline underline-offset-4 cursor-pointer w-fit"
              >
                Pricing
              </button>
            </div>

            <div className="sm:col-span-3 flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-[#1c1c1c] mb-1">
                Workspace
              </span>
              <button
                type="button"
                onClick={() =>
                  userData ? navigate("/dashboard") : setOpenLogin(true)
                }
                className="text-left text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] underline underline-offset-4 cursor-pointer w-fit"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() =>
                  userData ? navigate("/generate") : setOpenLogin(true)
                }
                className="text-left text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] underline underline-offset-4 cursor-pointer w-fit"
              >
                New Website
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-[#5f5f5d]">
            <span>
              &copy; {new Date().getFullYear()} WebGen.ai. All rights reserved.
            </span>
            <span>Designed for warm, effortless creation.</span>
          </div>
        </div>
      </footer>

      {openLogin && (
        <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
      )}
    </div>
  );
};

export default Home;
