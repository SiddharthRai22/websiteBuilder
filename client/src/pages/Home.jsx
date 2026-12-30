import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import LoginModal from "../components/LoginModal";
import { useSelector } from "react-redux";
import {
  ArrowUp,
  Sparkles,
  Smartphone,
  Rocket,
} from "lucide-react";
import axios from "axios";
import { serverUrl } from "../App";
import useLogout from "../hooks/useLogout";
import { useLocation, useNavigate } from "react-router-dom";
import BrandMark from "../components/BrandMark";
import AvatarMenu from "../components/AvatarMenu";
import HomeNavbar from "../components/HomeNavbar";
import MobileBottomNav from "../components/MobileBottomNav";
import { ConceptGallery, HeroScatter, StudioShowcase } from "../components/HomeVisuals";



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
  const { userData, userLoading } = useSelector((state) => state.user);
  const [websites, setWebsites] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState("");
  useEffect(() => {
    const nav = document.querySelector(".home-nav");
    if (!nav) return;
    const updateScrolledState = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolledState);
  }, []);
  const handleLogOut = useLogout();
  const navigate = useNavigate();
  const location = useLocation();
  const firstName = userData?.name?.trim()?.split(/\s+/)[0] || "there";

  const handleHomeNavClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigate("/");
  };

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
    <div className={`home-page min-h-screen bg-[#faf8fd] text-obsidian flex flex-col${userData ? " home-page-logged-in" : ""}`} inert={Boolean(openLogin)}>
      <HomeNavbar onOpenAuth={openAuth} />
      {/* Sticky Navigation on Cream */}
      <header className={`home-nav legacy-home-nav sticky top-0 z-50${userData ? " home-nav-logged-in" : " home-nav-logged-out"}`}>
        <div className="home-nav-inner max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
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
                onClick={handleHomeNavClick}
                aria-current={location.pathname === "/" ? "page" : undefined}
                className="text-[16px] font-normal text-obsidian hover:opacity-70 transition-opacity cursor-pointer"
              >
                Home
              </button>
              {userData && (
                <button
                  type="button"
                  onClick={() => navigate("/projects")}
                  aria-current={location.pathname === "/projects" ? "page" : undefined}
                  className="text-[16px] font-normal text-obsidian hover:opacity-70 transition-opacity cursor-pointer"
                >
                  Projects
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate("/pricing")}
                aria-current={location.pathname === "/pricing" ? "page" : undefined}
                className="text-[16px] font-normal text-obsidian hover:opacity-70 transition-opacity cursor-pointer"
              >
                Pricing
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {!userData ? (
              <>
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
              <button
                type="button"
                onClick={openAuth}
                className="home-mobile-get-started md:hidden btn-inset-dark"
              >
                Get Started
              </button>
              </>
            ) : <AvatarMenu userData={userData} variant="mobile" onCredits={() => navigate("/pricing")} onLogout={handleLogOut} />}
          </div>
        </div>

      </header>

      {/* Website builder introduction */}
      <section className={`home-hero px-5 sm:px-8${userData ? " home-hero-logged-in" : " home-hero-logged-out"}`}>
        <HeroScatter />
        <div className={`home-hero-content relative max-w-[1280px] mx-auto text-center${userLoading ? " is-loading" : ""}`} aria-hidden={userLoading}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h1 className="text-obsidian">
              {userData ? (
                <>
                  <span>What are we building</span>
                  <span><em>today</em>, {firstName}?</span>
                </>
              ) : (
                <>
                  <span className="home-hero-desktop-line">Build something you <em>love</em>,</span>
                  <span className="home-hero-desktop-line">just by describing it.</span>
                  <span className="home-hero-mobile-line">Build something</span>
                  <span className="home-hero-mobile-line">you <em>love</em>, just by</span>
                  <span className="home-hero-mobile-line">describing it.</span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[580px] mx-auto text-[16px] sm:text-[18px] font-normal leading-[1.55] text-slate">
              Dream it, describe it, launch it.
            </p>
          </motion.div>

          {/* Hero call to action */}
          <motion.form
            onSubmit={handlePromptAction}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="home-hero-form mt-10 mx-auto flex justify-center"
          >
            <button
              type="submit"
              className="home-hero-submit btn-inset-dark px-4 py-2 text-[14px] font-normal inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{userData ? "Start Building" : "Get Started"}</span>
              <ArrowUp size={15} />
            </button>
          </motion.form>

        </div>
      </section>

      {userData && <MobileBottomNav />}
      <StudioShowcase />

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
              onClick={() => navigate("/projects")}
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

      <footer className="site-footer mt-auto">
        <svg className="site-footer-contours" viewBox="0 0 1600 500" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke">
            <path d="M-40 132 C120 82 176 205 328 160 S550 112 692 175 942 234 1090 174 1340 92 1640 160" />
            <path d="M-40 154 C112 103 178 224 330 180 S552 132 693 197 944 255 1092 195 1344 114 1640 181" />
            <path d="M-40 178 C108 128 180 246 332 203 S554 156 694 220 946 279 1094 219 1346 139 1640 206" />
            <path d="M-40 204 C104 154 182 270 334 229 S556 182 696 247 948 305 1096 245 1348 165 1640 234" />
            <path d="M-40 230 C100 180 184 294 336 255 S558 208 698 274 950 332 1098 272 1350 192 1640 262" />
            <path d="M-40 257 C96 207 186 320 338 282 S560 236 700 301 952 359 1100 300 1352 220 1640 291" />
            <path d="M-40 285 C92 235 188 346 340 309 S562 264 702 329 954 387 1102 329 1354 248 1640 321" />
            <path d="M-40 313 C88 263 190 373 342 337 S564 292 704 358 956 415 1104 357 1356 276 1640 351" />
            <path d="M-40 342 C84 292 192 401 344 366 S566 322 706 387 958 444 1106 386 1358 305 1640 381" />
            <path d="M-40 371 C80 321 194 430 346 396 S568 351 708 417 960 474 1108 416 1360 334 1640 412" />
            <path d="M-40 400 C76 350 196 458 348 425 S570 381 710 446 962 503 1110 445 1362 363 1640 442" />
            <path d="M-40 430 C72 380 198 486 350 454 S572 411 712 476 964 532 1112 474 1364 392 1640 472" />
            <path d="M-40 460 C68 410 200 514 352 483 S574 440 714 506 966 561 1114 503 1366 420 1640 502" />
          </g>
        </svg>
        <div className="site-footer-inner">
          <div className="site-footer-main">
            <div className="site-footer-brand">
              <div className="site-footer-logo">
                <BrandMark size={34} />
                <span>WebGen.ai</span>
              </div>
              <p>Turn ideas into responsive, production-ready websites with AI.</p>
            </div>

            <div className="site-footer-link-groups">
              <nav className="site-footer-link-group" aria-label="Product">
                <span>Product</span>
                <button type="button" onClick={() => navigate("/")}>Home</button>
                <button type="button" onClick={() => navigate("/pricing")}>Pricing</button>
              </nav>

              <nav className="site-footer-link-group" aria-label="Workspace">
                <span>Workspace</span>
                <button type="button" onClick={() => userData ? navigate("/projects") : openAuth()}>Projects</button>
                <button type="button" onClick={() => userData ? navigate("/generate") : openAuth()}>New Website</button>
              </nav>
            </div>
          </div>

          <div className="site-footer-bottom">
            <span>&copy; {new Date().getFullYear()} WebGen.ai. All rights reserved.</span>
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
