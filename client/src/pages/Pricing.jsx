import React, { useState } from "react";
import { Check, ChevronDown, Coins, X } from "lucide-react";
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
const faqs = [
  ["What are credits?", "Credits are used each time you generate or update a website with AI."],
  ["Can I start for free?", "Yes. The Free plan lets you try WebGen.ai."],
  ["Monthly or Annual?", "Monthly is billed every month. Annual is billed once a year at a lower monthly price for paid plans."],
  ["Can I change my plan later?", "Plan changes will be available when paid plans launch."],
  ["Can I cancel anytime?", "Cancellation details will be shared when paid plans launch."],
];

export default function Pricing() {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const [annual, setAnnual] = useState(false);
  const [loading, setLoading] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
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
        <div className="pricing-profile">{userData?.name || "Guest"}</div>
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
              <div className="pricing-card-inner">
                <div className="pricing-tab">{index === 0 ? (active ? "Active ●" : "") : index === 1 ? `Save ${annual ? 21 : 27}%` : "Popular ●"}</div>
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
        <section className="pricing-faq">
          <h2>Frequently asked questions</h2>
          {faqs.map(([q, a], i) => <div key={q} className="pricing-faq-item">
            <button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              {q}<ChevronDown size={18} className={openFaq === i ? "rotated" : ""} />
            </button>
            {openFaq === i && <p>{a}</p>}
          </div>)}
        </section>
      </main>
    </div>
  );
}
