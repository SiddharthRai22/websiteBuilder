import React, { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import LoginModal from "../components/LoginModal";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import axios from "axios";
import { serverUrl } from "../config";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const STARTER_PROMPTS = [
  {
    label: "Architecture studio",
    prompt:
      "A warm minimalist architecture studio website with featured residential projects, studio philosophy, services, and an inquiry form.",
  },
  {
    label: "Artisan coffee roastery",
    prompt:
      "A specialty coffee roastery website featuring seasonal single-origin beans, brewing guides, cafe locations, and wholesale contact.",
  },
  {
    label: "Design portfolio",
    prompt:
      "An independent creative director portfolio with selected case studies, editorial bio, client roster, and a project inquiry form.",
  },
  {
    label: "SaaS waitlist",
    prompt:
      "A clean productivity software launch page with product workflow overview, pricing tiers, FAQ, and an email waitlist form.",
  },
];

const TEMPLATE_GALLERY = [
  {
    category: "Architecture · Studio",
    title: "Kessler & Partners",
    description:
      "Residential architecture studio featuring project monographs, material studies, and client consultation booking.",
    image: "/images/template_architecture_studio.jpg",
    prompt:
      "Design a warm minimalist residential architecture studio website for Kessler & Partners with a project showcase, studio approach, services, and consultation contact form.",
  },
  {
    category: "Hospitality · Retail",
    title: "Alder Coffee Roasters",
    description:
      "Small-batch coffee roastery presenting seasonal harvests, pour-over brew ratios, and wholesale subscriptions.",
    image: "/images/template_artisan_roastery.jpg",
    prompt:
      "Build a specialty coffee roastery website for Alder Coffee Roasters featuring seasonal roast profiles, brewing guides, tasting room hours, and wholesale inquiry form.",
  },
  {
    category: "Creative · Portfolio",
    title: "Maren Lindqvist",
    description:
      "Editorial art direction portfolio highlighting visual identity work, exhibition notes, and studio availability.",
    image: "/images/template_design_portfolio.jpg",
    prompt:
      "Create an editorial portfolio website for art director Maren Lindqvist showcasing selected visual identity projects, biography, services, and booking contact.",
  },
];

const CAPABILITIES = [
  {
    step: "01. Plain-language synthesis",
    title: "From brief to structured markup",
    body: "Describe your brand, audience, and sections in everyday English. WebGen.ai produces responsive HTML5, CSS Grid layouts, and interactive navigation without external dependencies.",
  },
  {
    step: "02. Live Monaco workspace",
    title: "Refine visually or edit source directly",
    body: "Request targeted updates in the side-by-side chat rail or open the built-in Monaco editor to inspect and tweak every line of HTML, CSS, and JavaScript in real time.",
  },
  {
    step: "03. One-click publishing",
    title: "Share a live URL immediately",
    body: "Deploy any draft from the editor or dashboard to generate a public preview link ready to send to clients, stakeholders, or teammates.",
  },
];

const Home = () => {
  const [openLogin, setOpenLogin] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [websites, setWebsites] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState("");
  const [failedImages, setFailedImages] = useState({});

  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      setOpenProfile(false);
      setMobileNavOpen(false);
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
        setWebsites(Array.isArray(result.data) ? result.data : []);
      } catch (error) {
        console.log(error);
      }
    };
    handleGetAllWebsites();
  }, [userData]);

  const handleStartBuilding = (promptOverride) => {
    const chosenPrompt = (
      typeof promptOverride === "string" ? promptOverride : heroPrompt
    ).trim();

    if (userData) {
      navigate("/generate", {
        state: chosenPrompt ? { initialPrompt: chosenPrompt } : undefined,
      });
      return;
    }

    if (chosenPrompt) {
      sessionStorage.setItem("pendingPrompt", chosenPrompt);
    }
    setOpenLogin(true);
  };

  const handleLoginSuccess = () => {
    const pending = sessionStorage.getItem("pendingPrompt");
    if (pending) {
      sessionStorage.removeItem("pendingPrompt");
      navigate("/generate", { state: { initialPrompt: pending } });
    }
  };

  const handleUseTemplate = (templatePrompt) => {
    setHeroPrompt(templatePrompt);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c]">
      <header className="sticky top-0 z-50 bg-[#f7f4ed]/90 backdrop-blur-md border-b border-[#eceae4]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="text-lg font-semibold tracking-[-0.02em] text-[#1c1c1c] whitespace-nowrap shrink-0"
          >
            WebGen.ai
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-normal text-[#1c1c1c]">
            <a
              href="#templates"
              className="hover:underline underline-offset-4 decoration-[#1c1c1c]/40 whitespace-nowrap shrink-0"
            >
              Templates
            </a>
            <a
              href="#capabilities"
              className="hover:underline underline-offset-4 decoration-[#1c1c1c]/40 whitespace-nowrap shrink-0"
            >
              Workflow
            </a>
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="hover:underline underline-offset-4 decoration-[#1c1c1c]/40 whitespace-nowrap shrink-0"
            >
              Pricing
            </button>
            {userData && (
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="hover:underline underline-offset-4 decoration-[#1c1c1c]/40 whitespace-nowrap shrink-0"
              >
                Dashboard
              </button>
            )}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {!userData ? (
              <button
                type="button"
                className="btn-dark text-sm font-normal whitespace-nowrap shrink-0"
                onClick={() => setOpenLogin(true)}
              >
                Get Started
              </button>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenProfile(!openProfile)}
                  className="flex items-center gap-2.5 rounded-[6px] px-2 py-1.5 hover:bg-[#1c1c1c]/5 transition"
                  aria-expanded={openProfile}
                  aria-label="Account menu"
                >
                  <img
                    src={
                      userData?.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        userData.name || "User"
                      )}&background=1c1c1c&color=fcfbf8`
                    }
                    alt={userData.name || "Account avatar"}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full border border-[#eceae4] object-cover"
                  />
                  <span className="hidden sm:inline text-sm text-[#1c1c1c] whitespace-nowrap">
                    {userData.name}
                  </span>
                </button>

                <AnimatePresence>
                  {openProfile && (
                    <Motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 mt-2 w-64 z-50 rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] shadow-[0_12px_32px_rgba(28,28,28,0.1)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-[#eceae4]">
                        <p className="text-sm font-semibold text-[#1c1c1c] truncate">
                          {userData.name}
                        </p>
                        <p className="text-xs text-[#5f5f5d] truncate mt-0.5">
                          {userData.email}
                        </p>
                        <p className="text-xs text-[#5f5f5d] mt-2 tabular-nums">
                          <span className="text-[#1c1c1c] font-semibold">
                            {userData.credits}
                          </span>{" "}
                          credits available ·{" "}
                          <span className="capitalize">{userData.plan}</span> plan
                        </p>
                      </div>

                      <div className="py-1">
                        <button
                          type="button"
                          className="w-full px-4 py-2.5 text-left text-sm text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
                          onClick={() => {
                            setOpenProfile(false);
                            navigate("/dashboard");
                          }}
                        >
                          Dashboard
                        </button>
                        <button
                          type="button"
                          className="w-full px-4 py-2.5 text-left text-sm text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
                          onClick={() => {
                            setOpenProfile(false);
                            navigate("/generate");
                          }}
                        >
                          New Website
                        </button>
                        <button
                          type="button"
                          className="w-full px-4 py-2.5 text-left text-sm text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
                          onClick={() => {
                            setOpenProfile(false);
                            navigate("/pricing");
                          }}
                        >
                          Buy Credits
                        </button>
                        <div className="my-1 border-t border-[#eceae4]" />
                        <button
                          type="button"
                          className="w-full px-4 py-2.5 text-left text-sm text-red-700 hover:bg-[#1c1c1c]/4 transition"
                          onClick={handleLogOut}
                        >
                          Log Out
                        </button>
                      </div>
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
            >
              {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-[#eceae4] bg-[#f7f4ed] px-6 py-4 space-y-2">
            <a
              href="#templates"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm text-[#1c1c1c]"
            >
              Templates
            </a>
            <a
              href="#capabilities"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm text-[#1c1c1c]"
            >
              Workflow
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                navigate("/pricing");
              }}
              className="block w-full text-left py-2 text-sm text-[#1c1c1c]"
            >
              Pricing
            </button>
            {userData && (
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  navigate("/dashboard");
                }}
                className="block w-full text-left py-2 text-sm text-[#1c1c1c]"
              >
                Dashboard
              </button>
            )}
          </div>
        )}
      </header>

      <main>
        <section className="hero-warm-wash border-b border-[#eceae4]">
          <div className="max-w-[960px] mx-auto px-6 pt-20 pb-20 md:pt-28 md:pb-28 text-center">
            <Motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-[40px] sm:text-[52px] md:text-[60px] font-semibold leading-[1.06] tracking-[-1.5px] text-[#1c1c1c] max-w-3xl mx-auto text-balance">
                Build and publish websites from a single prompt
              </h1>

              <p className="mt-6 max-w-xl mx-auto text-[18px] font-normal leading-[1.38] text-[#5f5f5d]">
                Describe what you want to create. WebGen.ai writes clean, responsive HTML, CSS, and JavaScript you can refine live and share instantly.
              </p>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 max-w-2xl mx-auto text-left"
            >
              <div className="rounded-[16px] bg-[#f7f4ed] border border-[#eceae4] p-4 sm:p-5 transition focus-within:border-[#3b82f6]/50 focus-within:shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                <label htmlFor="hero-prompt" className="sr-only">
                  Describe the website you want to build
                </label>
                <textarea
                  id="hero-prompt"
                  rows={3}
                  value={heroPrompt}
                  onChange={(e) => setHeroPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                      handleStartBuilding();
                    }
                  }}
                  placeholder="Describe your website, pages, tone, and features..."
                  className="w-full bg-transparent text-[16px] leading-[1.5] text-[#1c1c1c] placeholder-[#5f5f5d] resize-none outline-none"
                />

                <div className="mt-4 pt-3 border-t border-[#eceae4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {STARTER_PROMPTS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setHeroPrompt(item.prompt)}
                        className="rounded-full border border-[#eceae4] bg-[#f7f4ed] px-3 py-1.5 text-xs font-normal text-[#5f5f5d] hover:text-[#1c1c1c] hover:border-[#1c1c1c]/35 transition whitespace-nowrap"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStartBuilding()}
                    className="btn-dark inline-flex items-center justify-center gap-2 text-sm font-normal whitespace-nowrap shrink-0"
                  >
                    <span>
                      {userData ? "Generate Website" : "Start Building"}
                    </span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#5f5f5d]">
                <span>
                  {userData
                    ? `${userData.credits} credits available · 50 credits per site`
                    : "100 free starter credits on sign in · No credit card required"}
                </span>
                <span className="hidden sm:inline">Press Ctrl + Enter to start</span>
              </div>
            </Motion.div>
          </div>
        </section>

        <section className="border-b border-[#eceae4]">
          <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#eceae4]">
            <div className="md:pr-8">
              <p className="text-[40px] md:text-[48px] font-semibold leading-none tracking-[-1.2px] text-[#1c1c1c] tabular-nums">
                40s
              </p>
              <p className="mt-2.5 text-sm text-[#5f5f5d]">
                Average time to generate a complete responsive multi-view HTML draft
              </p>
            </div>
            <div className="md:px-8">
              <p className="text-[40px] md:text-[48px] font-semibold leading-none tracking-[-1.2px] text-[#1c1c1c] tabular-nums">
                100%
              </p>
              <p className="mt-2.5 text-sm text-[#5f5f5d]">
                Standalone code output with zero runtime framework lock-in
              </p>
            </div>
            <div className="md:pl-8">
              <p className="text-[40px] md:text-[48px] font-semibold leading-none tracking-[-1.2px] text-[#1c1c1c] tabular-nums">
                1-Click
              </p>
              <p className="mt-2.5 text-sm text-[#5f5f5d]">
                Instant public link deployment directly from your split-screen editor
              </p>
            </div>
          </div>
        </section>

        {userData && Array.isArray(websites) && websites.length > 0 && (
          <section className="max-w-[1200px] mx-auto px-6 py-20 border-b border-[#eceae4]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-[30px] md:text-[36px] font-semibold leading-[1.1] tracking-[-0.9px] text-[#1c1c1c]">
                  Your recent websites
                </h2>
                <p className="mt-2 text-base text-[#5f5f5d]">
                  Pick up where you left off in the live workspace editor.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="btn-ghost text-sm font-normal inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Open Dashboard</span>
                <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {websites.slice(0, 3).map((w) => (
                <article
                  key={w._id}
                  onClick={() => navigate(`/editor/${w._id}`)}
                  className="group cursor-pointer rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] hover:border-[#1c1c1c]/40 transition overflow-hidden flex flex-col"
                >
                  <div className="h-44 bg-white border-b border-[#eceae4] overflow-hidden relative">
                    <iframe
                      title={w.title}
                      srcDoc={w.latestCode}
                      scrolling="no"
                      className="w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <h3 className="text-[18px] font-normal leading-[1.3] text-[#1c1c1c] line-clamp-2 group-hover:underline underline-offset-4 decoration-[#1c1c1c]/40">
                      {w.title}
                    </h3>
                    <p className="text-xs text-[#5f5f5d] tabular-nums">
                      Updated {new Date(w.updatedAt).toLocaleDateString()} ·{" "}
                      {w.deployed ? "Published" : "Draft"}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section id="templates" className="max-w-[1200px] mx-auto px-6 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-[32px] md:text-[48px] font-semibold leading-[1.06] tracking-[-1.2px] text-[#1c1c1c] text-balance">
                Starter directions
              </h2>
              <p className="mt-3 text-base text-[#5f5f5d] max-w-xl">
                Choose a curated brief to populate the prompt composer, or write your own specification from scratch.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleStartBuilding()}
              className="btn-ghost text-sm font-normal self-start md:self-auto whitespace-nowrap"
            >
              Open Blank Prompt
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEMPLATE_GALLERY.map((tpl) => {
              const hasFailed = Boolean(failedImages[tpl.title]);
              return (
                <article
                  key={tpl.title}
                  className="rounded-[12px] bg-[#f7f4ed] border border-[#eceae4] hover:border-[#1c1c1c]/40 transition overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#eceae4]/50 border-b border-[#eceae4] overflow-hidden">
                    {!hasFailed ? (
                      <img
                        src={tpl.image}
                        alt={tpl.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [tpl.title]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#f7f4ed]">
                        <span className="text-xs text-[#5f5f5d]">
                          {tpl.category}
                        </span>
                        <span className="mt-1 text-lg font-semibold text-[#1c1c1c]">
                          {tpl.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-[#5f5f5d] mb-2">{tpl.category}</p>
                    <h3 className="text-[20px] font-normal leading-[1.25] text-[#1c1c1c] mb-2">
                      {tpl.title}
                    </h3>
                    <p className="text-sm leading-[1.55] text-[#5f5f5d] mb-6 flex-1">
                      {tpl.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#eceae4]">
                      <button
                        type="button"
                        onClick={() => handleUseTemplate(tpl.prompt)}
                        className="text-sm text-[#1c1c1c] underline underline-offset-4 decoration-[#1c1c1c]/40 hover:decoration-[#1c1c1c] transition"
                      >
                        Use prompt
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartBuilding(tpl.prompt)}
                        className="btn-cream text-xs font-normal inline-flex items-center gap-1"
                      >
                        <span>Build now</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="capabilities"
          className="border-t border-[#eceae4] bg-[#f7f4ed]"
        >
          <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <h2 className="text-[32px] md:text-[48px] font-semibold leading-[1.06] tracking-[-1.2px] text-[#1c1c1c] text-balance">
                  Designed for iteration, not dead-end mockups
                </h2>
                <p className="mt-4 text-base leading-[1.55] text-[#5f5f5d]">
                  Every project stays editable in plain web standards so you can review code, converse with AI to revise layouts, and deploy on demand.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#eceae4] border-y border-[#eceae4]">
                {CAPABILITIES.map((item) => (
                  <div key={item.step} className="py-7 first:pt-6 last:pb-6">
                    <p className="text-xs text-[#5f5f5d] mb-1.5">{item.step}</p>
                    <h3 className="text-[20px] font-semibold text-[#1c1c1c] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-[#5f5f5d] max-w-2xl">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-[1200px] mx-auto px-6 pb-8">
        <div className="footer-warm-wash rounded-[16px] border border-[#eceae4] px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-lg font-semibold tracking-[-0.02em] text-[#1c1c1c]">
              WebGen.ai
            </p>
            <p className="text-sm text-[#5f5f5d] mt-1">
              &copy; {new Date().getFullYear()} WebGen.ai. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#1c1c1c]">
            <a
              href="#templates"
              className="underline underline-offset-4 decoration-[#1c1c1c]/35 hover:decoration-[#1c1c1c]"
            >
              Templates
            </a>
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className="underline underline-offset-4 decoration-[#1c1c1c]/35 hover:decoration-[#1c1c1c]"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() =>
                userData ? navigate("/dashboard") : setOpenLogin(true)
              }
              className="underline underline-offset-4 decoration-[#1c1c1c]/35 hover:decoration-[#1c1c1c]"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleStartBuilding()}
              className="btn-dark text-sm font-normal"
            >
              {userData ? "New Website" : "Get Started"}
            </button>
          </div>
        </div>
      </footer>

      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default Home;
