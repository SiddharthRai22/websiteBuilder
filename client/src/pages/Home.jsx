import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LoginModal from "../components/LoginModal";
import { useDispatch, useSelector } from "react-redux";
import { ArrowUpRight, Coins } from "lucide-react";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const EXAMPLE_PROMPTS = [
  "Minimalist architecture studio portfolio",
  "Specialty coffee roastery landing page",
  "Developer analytics SaaS platform",
  "Editorial magazine with featured essays",
];

const Home = () => {
  const highlights = [
    {
      num: "01",
      title: "AI Generated Code",
      desc: "WebGen.ai writes clean, optimized code automatically for your website.",
    },
    {
      num: "02",
      title: "Fully Responsive Layouts",
      desc: "Your website will look perfect on mobile, tablet, and desktop devices.",
    },
    {
      num: "03",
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

  return (
    <div className="relative min-h-screen bg-[#F5F5F0] text-[#111111] overflow-x-hidden">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-[#F5F5F0]/95 backdrop-blur-sm border-b border-[#111111]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="font-[var(--font-display)] font-bold text-2xl tracking-[-0.03em] text-[#111111]">
              WebGen
            </span>
            <span className="px-1.5 py-0.5 rounded-md bg-[#D1FF00] text-[#111111] text-[10px] font-medium uppercase tracking-[0.05em]">
              .AI
            </span>
          </button>

          <nav className="flex items-center gap-4 sm:gap-7">
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hidden md:inline-flex text-[14px] font-light uppercase tracking-[0.02em] text-[#555555] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Pricing
            </button>

            {userData && (
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111111] text-[#F5F5F0] text-xs uppercase tracking-[0.05em] cursor-pointer hover:bg-[#1A1A1A] transition-colors"
              >
                <Coins size={13} className="text-[#D1FF00]" />
                <span>{userData.credits} Credits</span>
              </button>
            )}

            {!userData ? (
              <button
                type="button"
                onClick={() => setOpenLogin(true)}
                className="px-5 py-2.5 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer"
              >
                Get Started
              </button>
            ) : (
              <div className="relative flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/dashboard")}
                  className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#111111] text-[#F5F5F0] hover:bg-[#1A1A1A] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer"
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  className="flex items-center rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D1FF00] cursor-pointer"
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
                    className="w-9 h-9 rounded-xl border border-[#111111]/20 object-cover"
                  />
                </button>
                <AnimatePresence>
                  {openProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-12 w-60 z-50 rounded-2xl bg-[#1A1A1A] border border-[#333333] text-[#F5F5F0] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-[#333333]">
                        <p className="text-sm font-normal text-[#F5F5F0] truncate">
                          {userData.name}
                        </p>
                        <p className="text-xs font-light text-[#A1A1AA] truncate">
                          {userData.email}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/pricing");
                        }}
                        className="md:hidden w-full px-4 py-3 flex items-center justify-between text-xs uppercase tracking-[0.05em] border-b border-[#333333] hover:bg-[#222222] transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-[#D1FF00]">
                          <Coins size={13} />
                          Credits
                        </span>
                        <span>{userData.credits}</span>
                      </button>

                      <button
                        type="button"
                        className="w-full px-4 py-3 text-left text-xs uppercase tracking-[0.05em] hover:bg-[#222222] transition-colors cursor-pointer"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/dashboard");
                        }}
                      >
                        Dashboard
                      </button>
                      <button
                        type="button"
                        className="w-full px-4 py-3 text-left text-xs uppercase tracking-[0.05em] text-[#A1A1AA] hover:text-[#F5F5F0] hover:bg-[#222222] transition-colors cursor-pointer"
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/pricing");
                        }}
                      >
                        Pricing
                      </button>
                      <button
                        type="button"
                        className="w-full px-4 py-3 text-left text-xs uppercase tracking-[0.05em] text-[#D1FF00] hover:bg-[#222222] border-t border-[#333333] transition-colors cursor-pointer"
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
      </header>

      {/* Asymmetric 1:2 Hero Section */}
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-32 px-5 sm:px-8 overflow-hidden">
        {/* Abstract Curved Wind-Tunnel / Track Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        >
          <path
            d="M-120 420 C 260 120, 680 540, 1560 140"
            stroke="#555555"
            strokeWidth="1.25"
          />
          <path
            d="M-80 500 C 340 200, 780 580, 1520 220"
            stroke="#555555"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 1/3: Dark Interactive Prompt Module */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <form
              onSubmit={handlePromptAction}
              className="rounded-2xl bg-[#1A1A1A] border border-[#333333] p-6 sm:p-7 text-[#F5F5F0]"
            >
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#333333]">
                <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] font-medium">
                  Prompt Studio
                </span>
                <span className="text-xs uppercase tracking-[0.05em] text-[#A1A1AA]">
                  {userData ? `${userData.credits} CR` : "AI Ready"}
                </span>
              </div>

              <label
                htmlFor="hero-prompt"
                className="block text-xs uppercase tracking-[0.05em] text-[#A1A1AA] mb-2.5"
              >
                Describe your vision
              </label>
              <textarea
                id="hero-prompt"
                rows={4}
                value={heroPrompt}
                onChange={(e) => {
                  setHeroPrompt(e.target.value);
                  setSelectedChip(null);
                }}
                placeholder="e.g. An editorial architecture studio portfolio with asymmetric grid and dark gallery..."
                className="w-full rounded-xl bg-[#111111] border border-[#333333] p-4 text-sm font-light text-[#F5F5F0] placeholder-[#555555] outline-none resize-none focus:border-[#D1FF00] transition-colors"
              />

              <div className="mt-4 flex flex-wrap gap-2">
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
                      className={`px-3 py-1.5 rounded-xl text-[11px] uppercase tracking-[0.04em] border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#D1FF00] text-[#111111] border-[#D1FF00] font-medium"
                          : "bg-[#111111] text-[#A1A1AA] border-[#333333] hover:text-[#F5F5F0]"
                      }`}
                    >
                      {example}
                    </button>
                  );
                })}
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-3.5 px-6 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{userData ? "Generate Website" : "Start Building"}</span>
                <ArrowUpRight size={16} />
              </button>
            </form>
          </motion.div>

          {/* Right 2/3: Bold Display Serif Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7 order-1 lg:order-2 lg:pl-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111111] text-[#D1FF00] text-xs uppercase tracking-[0.05em] mb-7">
              <span>AI Website Architecture</span>
            </div>

            <h1 className="font-[var(--font-display)] font-bold text-5xl sm:text-7xl lg:text-[5.75rem] leading-[0.9] tracking-[-0.03em] text-[#111111]">
              Build bold websites at full speed.
            </h1>

            <p className="mt-8 max-w-xl text-base sm:text-lg font-light leading-[1.5] text-[#555555]">
              Share your vision, and let AI instantly engineer a modern,
              responsive website—ready to refine in the studio and deploy live.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  userData ? navigate("/dashboard") : setOpenLogin(true)
                }
                className="px-7 py-3.5 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{userData ? "Open Dashboard" : "Get Started"}</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="px-7 py-3.5 rounded-xl bg-[#111111] hover:bg-[#1A1A1A] text-[#F5F5F0] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer"
              >
                View Pricing
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Asymmetric Editorial Capabilities Split (Light Mode) */}
      {!userData && (
        <section className="border-t border-[#111111]/12 py-20 sm:py-28 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-[0.05em] text-[#555555] block mb-3">
                01 / Capabilities
              </span>
              <h2 className="font-[var(--font-display)] font-bold text-4xl sm:text-5xl leading-[0.95] tracking-[-0.02em] text-[#111111]">
                Precision built into every frame.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#111111]/15 border-t border-b border-[#111111]/15">
              {highlights.map((h) => (
                <div
                  key={h.num}
                  className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="px-2.5 py-1 rounded-xl bg-[#111111] text-[#D1FF00] text-xs uppercase tracking-[0.05em] font-medium">
                      {h.num}
                    </span>
                    <h3 className="font-[var(--font-display)] font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#111111]">
                      {h.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base font-light text-[#555555] max-w-sm leading-[1.5]">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dark Immersive Gallery Section (User Websites) */}
      {userData && websites?.length > 0 && (
        <section className="bg-[#111111] text-[#F5F5F0] py-20 sm:py-28 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] block mb-3">
                  02 / Garage
                </span>
                <h2 className="font-[var(--font-display)] font-bold text-4xl sm:text-[4rem] leading-[0.95] tracking-[-0.02em] text-[#F5F5F0]">
                  Your Websites
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="px-6 py-3 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] inline-flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>All Projects</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {websites.slice(0, 3).map((w) => (
                <div
                  key={w._id}
                  onClick={() => navigate(`/editor/${w._id}`)}
                  className="group cursor-pointer rounded-2xl bg-[#1A1A1A] border border-[#333333] hover:border-[#D1FF00] p-4 transition-colors"
                >
                  <div className="relative h-48 rounded-xl bg-[#111111] overflow-hidden border border-[#333333]">
                    <iframe
                      title={w.title}
                      srcDoc={w.latestCode}
                      scrolling="no"
                      className="w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                    />
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <h3 className="text-sm font-normal text-[#F5F5F0] line-clamp-1">
                      {w.title}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] shrink-0">
                      {new Date(w.updatedAt).getFullYear()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer Panel (Dark Charcoal in Lime Border Frame) */}
      <footer className="bg-[#111111] px-5 sm:px-8 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto rounded-3xl border-2 border-[#D1FF00] bg-[#1A1A1A] p-7 sm:p-10 text-[#F5F5F0]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#333333]">
            {/* Left Navigation Links */}
            <div className="md:col-span-5 flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] mb-1">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-left text-sm font-light uppercase tracking-[0.02em] text-[#F5F5F0] hover:text-[#D1FF00] transition-colors cursor-pointer w-fit"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                className="text-left text-sm font-light uppercase tracking-[0.02em] text-[#F5F5F0] hover:text-[#D1FF00] transition-colors cursor-pointer w-fit"
              >
                Pricing
              </button>
              {userData && (
                <button
                  type="button"
                  onClick={() => navigate("/dashboard")}
                  className="text-left text-sm font-light uppercase tracking-[0.02em] text-[#F5F5F0] hover:text-[#D1FF00] transition-colors cursor-pointer w-fit"
                >
                  Dashboard
                </button>
              )}
            </div>

            {/* Right Action / Studio Info */}
            <div className="md:col-span-7 md:text-right flex flex-col md:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] block mb-2">
                  WebGen.ai Studio
                </span>
                <p className="font-[var(--font-display)] font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#F5F5F0]">
                  Prompt. Build. Launch.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  userData ? navigate("/generate") : setOpenLogin(true)
                }
                className="px-6 py-3 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] inline-flex items-center gap-2 transition-colors cursor-pointer w-fit"
              >
                <span>{userData ? "New Website" : "Get Started"}</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          {/* Bottom Monochrome Strip */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.05em] text-[#A1A1AA]">
            <span>&copy; {new Date().getFullYear()} WebGen.ai</span>
            <div className="flex items-center gap-6">
              <span>HTML5</span>
              <span>Responsive</span>
              <span>Instant Deploy</span>
            </div>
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
