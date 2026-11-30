import { ArrowLeft, ArrowUpRight, Coins, Check, ChevronDown } from "lucide-react";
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
    <div className="min-h-screen bg-[#F5F5F0] text-[#111111] px-5 sm:px-8 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto">
        <button
          type="button"
          className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.05em] text-[#555555] hover:text-[#111111] transition-colors cursor-pointer"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={15} />
          <span>Back to Home</span>
        </button>

        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 pb-10 border-b border-[#111111]/15">
          <div className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.05em] text-[#555555] block mb-3">
              01 / Credit Packs
            </span>
            <h1 className="font-[var(--font-display)] font-bold text-5xl sm:text-[4rem] leading-[0.95] tracking-[-0.02em] text-[#111111]">
              Simple, transparent pricing.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base font-light text-[#555555] leading-[1.5]">
              Buy credits once, build websites anytime with AI. No recurring
              subscriptions.
            </p>
          </div>
        </div>

        {/* Plan Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.key}
              className={`relative rounded-2xl p-7 sm:p-8 flex flex-col transition-colors ${
                p.popular
                  ? "bg-[#111111] text-[#F5F5F0] border-2 border-[#D1FF00]"
                  : "bg-[#F5F5F0] text-[#111111] border border-[#111111]/20"
              }`}
            >
              {p.popular && (
                <span className="absolute top-6 right-6 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.05em] rounded-xl bg-[#D1FF00] text-[#111111]">
                  Most Popular
                </span>
              )}

              <h2 className="font-[var(--font-display)] font-bold text-2xl tracking-[-0.02em] mb-2">
                {p.name}
              </h2>
              <p
                className={`text-sm font-light leading-[1.5] mb-6 min-h-[42px] ${
                  p.popular ? "text-[#A1A1AA]" : "text-[#555555]"
                }`}
              >
                {p.description}
              </p>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-[var(--font-display)] font-bold text-5xl tracking-[-0.03em]">
                  {p.price}
                </span>
                <span
                  className={`text-xs uppercase tracking-[0.05em] ${
                    p.popular ? "text-[#A1A1AA]" : "text-[#555555]"
                  }`}
                >
                  / one-time
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-2 mb-7 px-3 py-1.5 rounded-xl w-fit text-xs uppercase tracking-[0.05em] ${
                  p.popular
                    ? "bg-[#1A1A1A] border border-[#333333] text-[#D1FF00]"
                    : "bg-[#111111] text-[#D1FF00]"
                }`}
              >
                <Coins size={13} />
                <span>{p.credits} Credits</span>
              </div>

              <ul className="space-y-3 mb-9 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm font-light">
                    <Check
                      size={15}
                      className={`mt-0.5 shrink-0 ${
                        p.popular ? "text-[#D1FF00]" : "text-[#111111]"
                      }`}
                    />
                    <span
                      className={
                        p.popular ? "text-[#F5F5F0]" : "text-[#111111]"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleBuy(p.key)}
                className={`w-full py-3.5 px-5 rounded-xl text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                  p.popular
                    ? "bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111]"
                    : "bg-[#111111] hover:bg-[#1A1A1A] text-[#F5F5F0]"
                }`}
              >
                <span>{loading === p.key ? "Redirecting..." : p.button}</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Wide Dark Add-on Strip */}
        <div className="mt-8 rounded-2xl bg-[#1A1A1A] border border-[#333333] text-[#F5F5F0] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] block mb-1.5">
              Pay as you build
            </span>
            <h3 className="font-[var(--font-display)] font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
              Credits never expire.
            </h3>
            <p className="text-sm font-light text-[#A1A1AA] mt-1">
              Top up once and keep your balance ready for future launches and
              edits.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(userData ? "/dashboard" : "/")}
            className="px-6 py-3.5 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer shrink-0 self-start sm:self-center inline-flex items-center gap-2"
          >
            <span>{userData ? "Open Dashboard" : "Start Building"}</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* FAQ Block */}
        <div className="mt-12 rounded-2xl border border-[#111111]/20 p-7 sm:p-9">
          <h3 className="font-[var(--font-display)] font-bold text-3xl tracking-[-0.02em] text-[#111111] mb-6">
            Frequently asked questions
          </h3>
          <div className="divide-y divide-[#111111]/15">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-base font-normal text-[#111111] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#555555] transition-transform duration-200 shrink-0 ${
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
                        <p className="pt-2.5 text-sm font-light text-[#555555] leading-[1.5]">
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
