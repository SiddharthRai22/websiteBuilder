import React, { useEffect, useId, useRef, useState } from "react";
import { Check, Coins, UserRound, X, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";
import BrandMark from "../components/BrandMark";
import "./Pricing.css";

const plans = [
  { key: "free", name: "Free", credits: 100, description: "Perfect for exploring WebGen.ai and building your first AI websites.",
    features: ["Generate AI-powered websites", "Responsive HTML & CSS output", "Basic animations and interactions"], button: "Get Started" },
  { key: "pro", name: "Pro", credits: 500, description: "Best for creators and freelancers who build websites regularly.",
    features: ["Faster AI website generation", "Edit and regenerate websites"], button: "Upgrade to Pro" },
  { key: "enterprise", name: "Enterprise", credits: 1000, description: "Advanced features for teams, agencies, and power users.",
    features: ["Unlimited website iterations", "Highest priority generation", "Team collaboration tools", "Dedicated customer support", "Early access to new AI features"], button: "Contact Sales" },
];
function CardShape({ featured }) {
  const pattern = useId().replace(/:/g, "");
  const shape = "M 28 1 H 264 C 292 1 278 41 313 41 H 372 Q 399 41 399 68 V 652 Q 399 679 372 679 H 28 Q 1 679 1 652 V 28 Q 1 1 28 1 Z";
  return <svg className="pricing-shape" viewBox="0 0 400 680" preserveAspectRatio="none" aria-hidden="true">
    {featured && <>
      <defs><pattern id={pattern} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <rect width="12" height="12" fill="#ffd334" /><rect width="5" height="12" fill="#efb91c" />
      </pattern></defs>
      <rect width="400" height="680" rx="28" fill={`url(#${pattern})`} />
    </>}
    <path d={shape} className="pricing-shape-fill" vectorEffect="non-scaling-stroke" />
  </svg>;
}

export default function Pricing() {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const [annual, setAnnual] = useState(false);
  const [loading, setLoading] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenu = useRef(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const outside = (e) => { if (!mobileMenu.current?.contains(e.target)) setMobileOpen(false); };
    const escape = (e) => { if (e.key === "Escape") setMobileOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [mobileOpen]);
  const mobileNavigate = (path) => { setMobileOpen(false); navigate(path); };
  const handleBuy = async (plankey) => {
    if (!userData) { navigate("/"); return; }
    if (plankey === "free") { navigate("/projects"); return; }
    setLoading(plankey);
    try {
      const result = await axios.post(`${serverUrl}/api/billing`, { planType: plankey }, { withCredentials: true });
      window.location.href = result.data.sessionUrl;
    } catch (error) {
      console.log(error);
      setLoading(null);
    }
  };
  return (
    <div className="pricing-page">
      <nav className="pricing-nav">
        <button className="pricing-brand" onClick={() => navigate("/")}><BrandMark size={28} /> WebGen.ai</button>
        <div className="pricing-menu">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/projects")}>Projects</button>
        </div>
        <div className="pricing-profile-wrap">
          <button className="pricing-profile" aria-label="Open profile menu" aria-expanded={profileOpen} onClick={() => setProfileOpen(!profileOpen)}><UserRound size={20} /></button>
          {profileOpen && <div className="pricing-profile-menu">
            <span>{userData?.name || "Guest"}</span>
            <button onClick={() => navigate("/projects")}>Projects</button>
          </div>}
        </div>
        <div className="pricing-mobile-menu" ref={mobileMenu}>
          <button className="pricing-menu-trigger" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={20} /> : <Menu size={20} />}</button>
          {mobileOpen && <div className="pricing-mobile-panel">
            <button onClick={() => mobileNavigate("/")}>Home</button>
            <button onClick={() => mobileNavigate("/projects")}>Projects</button>
            <div className="pricing-mobile-profile">
              {userData ? <>
                <span className="pricing-user-icon"><UserRound size={20} /></span>
                <div><strong>{userData.name}</strong><span>{userData.email}</span></div>
              </> : <button onClick={() => mobileNavigate("/")}>Login</button>}
            </div>
          </div>}
        </div>
      </nav>
      <main className="pricing-content">
        <div className="pricing-heading">
          <h1>Pricing</h1>
          <div className="pricing-toggle" aria-label="Billing period">
            <button aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
            <button aria-pressed={annual} onClick={() => setAnnual(true)}>Annual</button>
          </div>
        </div>
        <div className="pricing-cards">
          {plans.map((plan, index) => {
            const active = (userData?.plan || "free") === plan.key;
            const price = (annual ? [0, 15, 29] : [0, 19, 37])[index];
            return <article key={plan.key} className={`pricing-card ${plan.key}`}>
              <CardShape featured={index === 1} />
              <div className="pricing-card-inner">
                <div className="pricing-tab">{index === 0 ? (active ? "Active" : "") : index === 1 ? `Save ${annual ? 21 : 27}%` : "Popular"}{(index !== 0 || active) && <i />}</div>
                <h2>{plan.name}</h2>
                <div className="pricing-price">
                  {index === 1 && <s>${annual ? 19 : 26}</s>}
                  <strong>${price}</strong><span>/ month
                    {annual && index > 0 && <small>${index === 1 ? 180 : 348} billed yearly</small>}
                  </span>
                </div>
                <p className="pricing-description">{plan.description}</p>
                <div className="pricing-credits"><Coins size={15} /> {plan.credits} Credits</div>
                <ul>
                  {plans.flatMap((p, group) => p.features.map((feature) => ({ feature, included: group <= index }))).map(({ feature, included }) =>
                    <li key={feature} className={included ? "" : "excluded"}>
                      {included ? <span className="pricing-check"><Check size={13} /></span> : <X size={17} />}
                      {feature}
                    </li>
                  )}
                </ul>
                <button className="pricing-action" disabled={Boolean(loading)} onClick={() => handleBuy(plan.key)}>
                  {loading === plan.key ? "Redirecting..." : plan.button}
                </button>
              </div>
            </article>;
          })}
        </div>
      </main>
    </div>
  );
}
