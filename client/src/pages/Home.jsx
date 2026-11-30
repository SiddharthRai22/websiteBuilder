import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LoginModal from "../components/LoginModal";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, Check, Coins, Sparkles } from "lucide-react";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const EXAMPLE_PROMPTS = [
  "Minimalist architecture studio portfolio with project gallery",
  "Specialty coffee roastery landing page with subscription tiers",
  "Developer analytics SaaS with dark UI and pricing comparison",
  "Boutique editorial magazine with featured essays",
];

const CHECKLIST_ITEMS = [
  "Semantic HTML5 & responsive CSS layout",
  "Mobile, tablet & desktop breakpoints",
  "Clean typography & visual hierarchy",
  "Interactive states & smooth transitions",
  "One-click live deployment & shareable link",
];

const Home = () => {
  const highlights = [
    {
      title: "AI Generated Code",
      desc: "WebGen.ai writes clean, optimized code automatically for your website.",
    },
    {
      title: "Fully Responsive Layouts",
      desc: "Your website will look perfect on mobile, tablet, and desktop devices.",
    },
    {
      title: "Production Ready Output",
      desc: "Get a scalable, deployable website instantly with AI.",
    },
  ];

  const [openLogin, setOpenLogin] = useState(false);
  const { userData } = useSelector((state) => state.user);
  const [openProfile, setOpenProfile] = useState(false);
  const [websites, setWebsites] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState("");
  const [selectedChip, setSelectedChip] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      setOpenProfile(false);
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

  const handleChipSelect = (index, text) => {
    setSelectedChip(index);
    setHeroPrompt(text);
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden">
      {/* Top Navigation */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#09090B]/85 backdrop-blur-md border-b border-[#27272A]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[#FAFAFA] cursor-pointer"
          >
            <span>WebGen</span>
            <span className="text-[#F6894A]">.ai</span>
          </button>

          <nav className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hidden md:inline-flex text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Pricing
            </button>

            {userData && (
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171717] border border-[#27272A] text-sm cursor-pointer hover:bg-[#1C1C1C] transition-colors"
              >
                <Coins size={14} className="text-[#F6894A]" />
                <span className="text-[#A1A1AA]">Credits</span>
                <span className="text-[#FAFAFA] font-medium">
                  {userData.credits}
                </span>
              </button>
            )}

            {!userData ? (
              <button
                type="button"
                onClick={() => setOpenLogin(true)}
                className="px-4 py-2 rounded-lg bg-[#FAFAFA] hover:bg-[#D4D4D4] text-[#09090B] text-sm font-medium transition-colors cursor-pointer"
              >
                Get Started
              </button>
            ) : (
              <div className="relative flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/dashboard")}
                  className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg bg-[#171717] border border-[#27272A] hover:bg-[#1C1C1C] text-sm font-medium text-[#FAFAFA] transition-colors cursor-pointer"
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  className="flex items-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#F6894A]/50 cursor-pointer"
                  onClick={() => setOpenProfile(!openProfile)}
                  aria-label="Open account menu"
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
                    className="w-9 h-9 rounded-full border border-[#27272A] object-cover"
                  />
                </button>
                <AnimatePresence>
                  {openProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-12 w-60 z-50 rounded-xl bg-[#171717] border border-[#27272A] shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-[#27272A]">
                        <p className="text-sm font-medium text-[#FAFAFA] truncate">
                          {userData.name}
                        </p>
                        <p className="text-xs text-[#A1A1AA] truncate">
                          {userData.email}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/pricing");
                        }}
                        className="md:hidden w-full px-4 py-3 flex items-center justify-between text-sm border-b border-[#27272A] hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-[#A1A1AA]">
                          <Coins size={14} className="text-[#F6894A]" />
                          Credits
                        </span>
                        <span className="text-[#FAFAFA] font-medium">
                          {userData.credits}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="w-full px-4 py-2.5 text-left text-sm text-[#FAFAFA] hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/dashboard");
                        }}
                      >
                        Dashboard
                      </button>
                      <button
                        type="button"
                        className="w-full px-4 py-2.5 text-left text-sm text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/pricing");
                        }}
                      >
                        Pricing
                      </button>
                      <button
                        type="button"
                        className="w-full px-4 py-2.5 text-left text-sm text-[#F6894A] hover:bg-[#1C1C1C] border-t border-[#27272A] transition-colors cursor-pointer"
                        onClick={handleLogOut}
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </nav>
        </div>
      </motion.header>

      {/* Hero Stage */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-5 sm:px-6 overflow-hidden">
        {/* Atmospheric Scenic Gradient Wash behind interface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[460px] rounded-full bg-radial from-[#FE4019]/22 via-[#F6894A]/12 to-transparent blur-3xl" />
          <div className="absolute top-24 left-1/4 w-[420px] h-[300px] rounded-full bg-[#F6894A]/10 blur-[120px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/30 via-[#09090B]/70 to-[#09090B]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] border border-[#27272A] text-[11px] font-medium text-[#D4D4D4] mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00C950]" />
            <span>AI Website Builder</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-serif font-normal text-4xl sm:text-5xl md:text-[3.75rem] leading-[1.02] tracking-[-0.05em] text-[#FAFAFA]"
          >
            Build stunning websites,
            <br />
            ready for launch.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 max-w-xl mx-auto text-[#D4D4D4] text-base sm:text-lg leading-relaxed"
          >
            Share your vision, and let AI instantly create a modern, fully
            responsive website you can refine and deploy.
          </motion.p>

          {/* Prompt Module */}
          <motion.form
            onSubmit={handlePromptAction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-10 max-w-2xl mx-auto"
          >
            <div className="rounded-2xl bg-[#171717] border border-[#27272A] p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_20px_60px_rgba(0,0,0,0.65)] focus-within:border-[#F6894A]/60 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <input
                  type="text"
                  value={heroPrompt}
                  onChange={(e) => {
                    setHeroPrompt(e.target.value);
                    setSelectedChip(null);
                  }}
                  placeholder="Describe the website you want to build..."
                  className="flex-1 bg-transparent px-4 py-3 text-sm sm:text-base text-[#FAFAFA] placeholder-[#A1A1AA] outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F6894A] hover:bg-[#FE4019] text-[#09090B] text-sm font-medium transition-colors cursor-pointer shrink-0"
                >
                  <span>{userData ? "Generate Site" : "Get Started"}</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="flex items-center justify-between px-3 pt-2 pb-1 border-t border-[#27272A]/70 mt-1 text-xs text-[#A1A1AA]">
                <span className="flex items-center gap-1.5">
                  <Sparkles size={12} className="text-[#F6894A]" />
                  Instant HTML, CSS & responsive layout
                </span>
                <span className="hidden sm:inline text-[#A1A1AA]">
                  {userData ? `${userData.credits} credits available` : "Free to start"}
                </span>
              </div>
            </div>
          </motion.form>

          {/* Example Chips Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto"
          >
            {EXAMPLE_PROMPTS.map((example, idx) => {
              const isSelected = selectedChip === idx;
              return (
                <button
                  key={example}
                  type="button"
                  onClick={() => handleChipSelect(idx, example)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#FAFAFA] text-[#09090B] border-[#FAFAFA]"
                      : "bg-[#171717] text-[#A1A1AA] border-[#27272A] hover:text-[#FAFAFA] hover:border-[#3f3f46]"
                  }`}
                >
                  {example}
                </button>
              );
            })}
          </motion.div>

          {userData && (
            <div className="mt-7">
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
              >
                <span>Go to your Dashboard</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Feature Callout (when logged out or as core product overview) */}
      {!userData && (
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-24 sm:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-[#171717] border border-[#27272A] p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-3">
                  Built for speed & craft
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.05] tracking-[-0.04em] text-[#FAFAFA]">
                  From a single prompt to a live site.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                {highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[#1C1C1C] border border-[#27272A] p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#FAFAFA] mb-1.5">
                      {h.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      {h.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#1C1C1C] border border-[#27272A] p-6 sm:p-7">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#27272A]">
                <span className="text-sm font-medium text-[#FAFAFA]">
                  Included in every build
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#232323] text-[#00C950] border border-[#27272A] font-medium">
                  Ready
                </span>
              </div>

              <ul className="space-y-3.5">
                {CHECKLIST_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#D4D4D4]"
                  >
                    <span className="mt-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-[#00C950]/15 text-[#00C950] shrink-0">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </section>
      )}

      {/* User Websites Gallery */}
      {userData && websites?.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-24 sm:pb-32">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                Recent Work
              </p>
              <h2 className="font-serif font-normal text-3xl tracking-[-0.04em] text-[#FAFAFA]">
                Your Websites
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              View all &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websites.slice(0, 3).map((w) => (
              <motion.div
                key={w._id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => navigate(`/editor/${w._id}`)}
                className="group cursor-pointer rounded-2xl bg-[#171717] border border-[#27272A] hover:border-[#3f3f46] overflow-hidden transition-colors"
              >
                <div className="relative h-44 bg-[#09090B] overflow-hidden border-b border-[#27272A]">
                  <iframe
                    title={w.title}
                    srcDoc={w.latestCode}
                    scrolling="no"
                    className="w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-medium text-[#FAFAFA] line-clamp-1 mb-1">
                    {w.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    Last updated {new Date(w.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-[#27272A] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <span>
            &copy; {new Date().getFullYear()} WebGen.ai. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Pricing
            </button>
            {userData && (
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
              >
                Dashboard
              </button>
            )}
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
