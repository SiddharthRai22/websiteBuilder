import { ArrowLeft, Check } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion } from "motion/react";
import { useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../config";

const plans = [
  {
    key: "free",
    name: "Free",
    audience: "For exploring WebGen.ai",
    price: "₹0",
    credits: 100,
    description:
      "Build your first AI-generated websites with full preview and code access.",
    features: [
      "100 starter generation credits",
      "Responsive HTML5 & CSS3 output",
      "Built-in Monaco code editor",
    ],
    popular: false,
    button: "Get Started",
  },
  {
    key: "pro",
    name: "Pro",
    audience: "For creators & freelancers",
    price: "₹499",
    credits: 500,
    description:
      "Designed for builders shipping multiple client and personal sites.",
    features: [
      "500 one-time generation credits",
      "Iterative AI chat refinements",
      "Instant public slug deployment",
    ],
    popular: true,
    button: "Upgrade to Pro",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    audience: "For teams & agencies",
    price: "₹1499",
    credits: 1000,
    description:
      "High-volume credit pack for studios producing client sites at scale.",
    features: [
      "1,000 one-time generation credits",
      "Priority AI generation queue",
      "Unlimited manual Monaco edits",
      "Dedicated customer support",
      "Early access to new capabilities",
    ],
    popular: false,
    button: "Upgrade to Enterprise",
  },
];

const Pricing = () => {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(null);
  const [billingError, setBillingError] = useState("");

  const handleBuy = async (plankey) => {
    setBillingError("");
    if (!userData) {
      navigate("/");
      return;
    }
    if (plankey === "free") {
      navigate("/dashboard");
      return;
    }
    setLoading(plankey);
    try {
      const result = await axios.post(
        `${serverUrl}/api/billing`,
        { planType: plankey },
        { withCredentials: true }
      );
      window.location.assign(result.data.sessionUrl);
    } catch (error) {
      console.log(error);
      setBillingError(
        error.response?.data?.message ||
          "Checkout is unavailable in this environment."
      );
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c]">
      <header className="sticky top-0 z-40 bg-[#f7f4ed]/90 backdrop-blur-md border-b border-[#eceae4]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm text-[#5f5f5d] hover:text-[#1c1c1c] transition"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-lg font-semibold tracking-[-0.02em] text-[#1c1c1c]"
          >
            WebGen.ai
          </button>
        </div>
      </header>

      <main className="hero-warm-wash pb-24">
        <div className="max-w-[1200px] mx-auto px-6 pt-16 md:pt-20">
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto text-center mb-14"
          >
            <h1 className="text-[36px] md:text-[48px] font-semibold leading-[1.06] tracking-[-1.2px] text-[#1c1c1c] text-balance">
              Simple, transparent pricing
            </h1>
            <p className="mt-4 text-[18px] leading-[1.38] text-[#5f5f5d]">
              Buy credits once, build websites anytime. No recurring subscription lock-in.
            </p>
          </Motion.div>

          {billingError && (
            <div className="max-w-2xl mx-auto mb-8 rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 text-center">
              {billingError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((p, i) => (
              <Motion.div
                key={p.key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-[12px] bg-[#f7f4ed] p-8 flex flex-col border transition ${
                  p.popular
                    ? "border-[#1c1c1c]"
                    : "border-[#eceae4] hover:border-[#1c1c1c]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="text-[20px] font-semibold text-[#1c1c1c]">
                    {p.name}
                  </h2>
                  {p.popular && (
                    <span className="text-xs font-normal text-[#1c1c1c]">
                      Most Popular
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#5f5f5d] mb-3">{p.audience}</p>
                <p className="text-sm leading-[1.5] text-[#5f5f5d] mb-6">
                  {p.description}
                </p>

                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-[40px] font-semibold tracking-[-1px] text-[#1c1c1c] tabular-nums">
                    {p.price}
                  </span>
                  <span className="text-sm text-[#5f5f5d]">/ one-time</span>
                </div>

                <p className="text-sm text-[#1c1c1c] pb-6 mb-6 border-b border-[#eceae4] tabular-nums">
                  <span className="font-semibold">{p.credits}</span> generation
                  credits
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-[#1c1c1c]/85"
                    >
                      <Check
                        size={16}
                        className="text-[#1c1c1c] mt-0.5 shrink-0"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  disabled={Boolean(loading)}
                  onClick={() => handleBuy(p.key)}
                  className={`w-full py-2.5 text-sm font-normal whitespace-nowrap disabled:opacity-60 ${
                    p.popular ? "btn-dark" : "btn-ghost"
                  }`}
                >
                  {loading === p.key ? "Redirecting..." : p.button}
                </button>
              </Motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pricing;
