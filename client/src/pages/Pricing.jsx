import { ArrowLeft, Coins, Check, ChevronDown } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";

const plans = [
  {
    key: "free",
    name: "Free",
    price: "₹0",
    credits: 100,
    description:
      "Perfect for exploring WebGen.ai and building your first AI websites.",
    features: [
      "Generate AI-powered websites",
      "Responsive HTML & CSS output",
      "Basic animations and interactions",
    ],
    popular: false,
    button: "Get Started",
  },
  {
    key: "pro",
    name: "Pro",
    price: "₹499",
    credits: 500,
    description:
      "Best for creators and freelancers who build websites regularly.",
    features: [
      "Everything in Free",
      "Faster AI website generation",
      "Edit and regenerate websites",
    ],
    popular: true,
    button: "Upgrade to Pro",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    price: "₹1499",
    credits: 1000,
    description: "Advanced features for teams, agencies, and power users.",
    features: [
      "Unlimited website iterations",
      "Highest priority generation",
      "Team collaboration tools",
      "Dedicated customer support",
      "Early access to new AI features",
    ],
    popular: false,
    button: "Contact Sales",
  },
];

const FAQS = [
  {
    q: "How do credits work?",
    a: "Each website generation or major AI update uses credits from your balance. Credits are purchased once and never expire.",
  },
  {
    q: "Can I edit and deploy websites built on the Free plan?",
    a: "Yes. Every generated website can be previewed, edited in the code & chat studio, and deployed with a shareable live link.",
  },
  {
    q: "Is this a recurring subscription?",
    a: "No. All credit packs are one-time purchases—top up only when you need more credits.",
  },
];

const Pricing = () => {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const handleBuy = async (plankey) => {
    if (!userData) {
      navigate("/");
      return;
    }
    if (plankey == "free") {
      navigate("/dashboard");
      return;
    }
    setLoading(plankey);
    try {
      const result = await axios.post(
        `${serverUrl}/api/billing`,
        { planType: plankey },
        { withCredentials: true },
      );
      window.location.href = result.data.sessionUrl;
    } catch (error) {
      console.log(error);
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1c1c1c]">
      <div className="hero-warm-wash px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-[1200px] mx-auto">
          <button
            type="button"
            className="mb-10 inline-flex items-center gap-2 text-[14px] text-[#5f5f5d] hover:text-[#1c1c1c] transition-colors cursor-pointer"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div className="max-w-[680px] mx-auto text-center">
            <h1 className="text-[36px] sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.9px] sm:tracking-[-1.2px] text-[#1c1c1c] mb-4">
              Simple, transparent pricing
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.38] text-[#5f5f5d]">
              Buy credits once, build websites anytime with AI.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-20">
        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.key}
              className={`relative rounded-[12px] p-7 sm:p-8 flex flex-col transition-colors ${
                p.popular
                  ? "bg-[#fcfbf8] border border-[rgba(28,28,28,0.4)] shadow-[0px_4px_12px_rgba(0,0,0,0.06)]"
                  : "bg-[#f7f4ed] border border-[#eceae4] hover:border-[rgba(28,28,28,0.4)]"
              }`}
            >
              {p.popular && (
                <span className="absolute top-6 right-6 px-3 py-1 text-[12px] rounded-full bg-[#1c1c1c] text-[#fcfbf8]">
                  Most Popular
                </span>
              )}

              <h2 className="text-[20px] font-normal leading-[1.25] text-[#1c1c1c] mb-2">
                {p.name}
              </h2>
              <p className="text-[14px] text-[#5f5f5d] leading-[1.5] mb-6 min-h-[42px]">
                {p.description}
              </p>

              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-[36px] sm:text-[42px] font-semibold leading-none tracking-[-0.9px] text-[#1c1c1c]">
                  {p.price}
                </span>
                <span className="text-[14px] text-[#5f5f5d]">/one-time</span>
              </div>

              <div className="inline-flex items-center gap-2 mb-7 px-3 py-1.5 rounded-full bg-[rgba(28,28,28,0.04)] border border-[#eceae4] w-fit text-[13px] text-[#1c1c1c]">
                <Coins size={14} className="text-[#5f5f5d]" />
                <span>{p.credits} Credits</span>
              </div>

              <ul className="space-y-3 mb-9 flex-1">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-[14px] text-[rgba(28,28,28,0.82)]"
                  >
                    <Check size={16} className="text-[#1c1c1c] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleBuy(p.key)}
                className={`w-full py-2.5 px-4 text-[14px] font-normal cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                  p.popular ? "btn-inset-dark" : "btn-ghost-warm"
                }`}
              >
                {loading === p.key ? "Redirecting..." : p.button}
              </button>
            </div>
          ))}
        </div>

        {/* One-time purchase container */}
        <div className="mt-8 rounded-[16px] bg-[#fcfbf8] border border-[#eceae4] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-[20px] font-normal text-[#1c1c1c] mb-1">
              Pay once, build at your own pace
            </h3>
            <p className="text-[14px] text-[#5f5f5d] leading-[1.5]">
              No recurring subscriptions. Credits remain in your account until
              you use them to generate or update a site.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(userData ? "/dashboard" : "/")}
            className="btn-inset-dark px-5 py-2.5 text-[14px] shrink-0 self-start sm:self-center cursor-pointer"
          >
            {userData ? "Open Dashboard" : "Start Building"}
          </button>
        </div>

        {/* FAQ Block */}
        <div className="mt-10 rounded-[16px] bg-[#f7f4ed] border border-[#eceae4] p-7 sm:p-8">
          <h3 className="text-[28px] sm:text-[32px] font-semibold leading-[1.1] tracking-[-0.8px] text-[#1c1c1c] mb-6">
            Frequently asked questions
          </h3>
          <div className="divide-y divide-[#eceae4]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-[16px] font-normal text-[#1c1c1c] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#5f5f5d] transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2.5 text-[14px] text-[#5f5f5d] leading-[1.5]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
