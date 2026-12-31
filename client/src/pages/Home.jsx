import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import footerField from "../assets/footer-field.webp";
import LoginModal from "../components/LoginModal";
import { useSelector } from "react-redux";
import {
  ArrowRight,
  Sparkles,
  Smartphone,
  Rocket,
} from "lucide-react";
import axios from "axios";
import { serverUrl } from "../App";
import useLogout from "../hooks/useLogout";
import { useLocation, useNavigate } from "react-router-dom";
import webgenLogo from "../assets/logo.png";
import AvatarMenu from "../components/AvatarMenu";
import HomeNavbar from "../components/HomeNavbar";
import MobileBottomNav from "../components/MobileBottomNav";
import { ConceptGallery, HeroScatter, StudioShowcase } from "../components/HomeVisuals";
import { readHeroIdentityCache } from "../utils/heroIdentityCache";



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
  const [savedHeroIdentity] = useState(readHeroIdentityCache);
  const [websites, setWebsites] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState("");
  const heroSubtitle = "Dream it, describe it, launch it.";
  const [typedHeroSubtitle, setTypedHeroSubtitle] = useState("");
  useEffect(() => {
    let index = 0;
    const typingTimer = window.setInterval(() => {
      index += 1;
      setTypedHeroSubtitle(heroSubtitle.slice(0, index));
      if (index >= heroSubtitle.length) window.clearInterval(typingTimer);
    }, 32);
    return () => window.clearInterval(typingTimer);
  }, []);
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
  const heroIsLoggedIn = Boolean(userData) || (userLoading && savedHeroIdentity?.wasLoggedIn === true);
  const heroFirstName = userData ? firstName : savedHeroIdentity?.firstName || "there";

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
              <img className="webgen-wordmark navbar-wordmark" src={webgenLogo} alt="WebGen.ai" />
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
        <div className="home-hero-content relative max-w-[1280px] mx-auto text-center">
            <h1 className="text-obsidian">
              {heroIsLoggedIn ? (
                <>
                  <span>What are we building</span>
                  <span><em>today</em>, {heroFirstName}?</span>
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

            <p className="home-hero-subtitle mt-5 max-w-[580px] mx-auto text-[16px] sm:text-[18px] font-normal leading-[1.55] text-slate" aria-label={heroSubtitle}>
              <span aria-hidden="true">{typedHeroSubtitle}</span><span className="home-hero-typing-caret" aria-hidden="true" />
            </p>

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
              disabled={userLoading}
              className="home-hero-submit btn-inset-dark px-4 py-2 text-[14px] font-normal inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{userData ? "Start Building" : "Get Started"}</span>
              <ArrowRight size={15} />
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

      <footer className="home-footer mt-auto">
        <div className="home-footer-inner">
          <div className="home-footer-columns">
            <div className="home-footer-brand">
              <button type="button" className="home-footer-logo" aria-label="WebGen.ai home" onClick={() => navigate("/")}>
                <img className="webgen-wordmark" src={webgenLogo} alt="WebGen.ai" />
              </button>
              <p>Turn ideas into responsive, production-ready websites with AI.</p>
            </div>

            <div className="home-footer-links">
              <nav className="home-footer-link-group" aria-label="Product">
                <span>Product</span>
                <button type="button" onClick={() => navigate("/")}>Home</button>
                <button type="button" onClick={() => { navigate("/pricing"); window.scrollTo(0, 0); }}>Pricing</button>
              </nav>

              <nav className="home-footer-link-group" aria-label="Workspace">
                <span>Workspace</span>
                <button type="button" onClick={() => userData ? navigate("/projects") : openAuth()}>Projects</button>
                <button type="button" onClick={() => userData ? navigate("/generate") : openAuth()}>New Website</button>
              </nav>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span className="home-footer-copyright">
              &copy; {new Date().getFullYear()} WebGen.ai. All rights reserved.
            </span>
            <span className="home-footer-tagline">Privacy policy&nbsp; | &nbsp;Terms of Service</span>
            <div className="home-footer-social" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.5 3.8-6.5 3.8Z" /></svg>
              <svg viewBox="0 0 24 24" focusable="false"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" /></svg>
              <svg viewBox="0 0 24 24" focusable="false"><path d="M7.1 2h9.8A5.1 5.1 0 0 1 22 7.1v9.8a5.1 5.1 0 0 1-5.1 5.1H7.1A5.1 5.1 0 0 1 2 16.9V7.1A5.1 5.1 0 0 1 7.1 2Zm0 2A3.1 3.1 0 0 0 4 7.1v9.8A3.1 3.1 0 0 0 7.1 20h9.8a3.1 3.1 0 0 0 3.1-3.1V7.1A3.1 3.1 0 0 0 16.9 4H7.1Zm4.9 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" /></svg>
            </div>
          </div>
        </div>
        <div className="home-footer-art-wrap" aria-hidden="true">
          <img src={footerField} alt="" loading="lazy" />
        </div>
      </footer>

    </div>
    {openLogin && <LoginModal open onClose={closeAuth} />}
    </>
  );
};

export default Home;
