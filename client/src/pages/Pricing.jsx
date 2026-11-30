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
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] px-5 sm:px-6 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-3">
            Pricing
          </p>
          <h1 className="font-serif font-normal text-4xl sm:text-5xl leading-[1.02] tracking-[-0.04em] text-[#FAFAFA] mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed">
            Buy credits once, build websites anytime with AI.
          </p>
        </motion.div>

        {/* Plan Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className={`relative rounded-2xl p-7 sm:p-8 border flex flex-col transition-colors ${
                p.popular
                  ? "bg-[#1C1C1C] border-[#F6894A]/50"
                  : "bg-[#171717] border-[#27272A] hover:border-[#3f3f46]"
              }`}
            >
              {p.popular && (
                <span className="absolute top-6 right-6 px-3 py-1 text-[11px] font-medium rounded-full bg-[#FAFAFA] text-[#09090B]">
                  Most Popular
                </span>
              )}

              <h2 className="text-xl font-semibold text-[#FAFAFA] mb-2">
                {p.name}
              </h2>
              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 min-h-[42px]">
                {p.description}
              </p>

              <div className="flex items-baseline gap-1.5 mb-3">
                <span className="font-serif font-normal text-4xl tracking-[-0.04em] text-[#FAFAFA]">
                  {p.price}
                </span>
                <span className="text-xs text-[#A1A1AA]">/one-time</span>
              </div>

              <div className="inline-flex items-center gap-2 mb-7 px-3 py-1.5 rounded-lg bg-[#232323] border border-[#27272A] w-fit">
                <Coins size={15} className="text-[#F6894A]" />
                <span className="text-xs font-medium text-[#FAFAFA]">
                  {p.credits} Credits
                </span>
              </div>

              <ul className="space-y-3 mb-9 flex-1">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-[#D4D4D4]"
                  >
                    <Check
                      size={16}
                      className="text-[#00C950] mt-0.5 shrink-0"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                onClick={() => handleBuy(p.key)}
                className={`w-full py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                  p.popular
                    ? "bg-[#F6894A] hover:bg-[#FE4019] text-[#09090B]"
                    : "bg-[#232323] hover:bg-[#2c2c30] text-[#FAFAFA] border border-[#27272A]"
                }`}
              >
                {loading === p.key ? "Redirecting..." : p.button}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Wide One-Time Purchase Add-on Strip */}
        <div className="mt-8 rounded-2xl bg-[#171717] border border-[#27272A] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">
              Pay as you build
            </p>
            <h3 className="text-lg font-semibold text-[#FAFAFA]">
              No subscriptions, no expiring credits.
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-1">
              Every credit pack stays in your account until you use it to
              generate or refine a site.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(userData ? "/dashboard" : "/")}
            className="px-5 py-2.5 rounded-xl bg-[#FAFAFA] hover:bg-[#D4D4D4] text-[#09090B] text-sm font-medium transition-colors cursor-pointer shrink-0 self-start sm:self-center"
          >
            {userData ? "Open Dashboard" : "Start Building"}
          </button>
        </div>

        {/* Supporting FAQ Block */}
        <div className="mt-12 rounded-2xl bg-[#171717] border border-[#27272A] p-6 sm:p-8">
          <h3 className="font-serif font-normal text-2xl tracking-[-0.03em] text-[#FAFAFA] mb-6">
            Frequently asked questions
          </h3>
          <div className="divide-y divide-[#27272A]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm font-medium text-[#FAFAFA] hover:text-[#D4D4D4] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#A1A1AA] transition-transform duration-200 shrink-0 ${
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
                        <p className="pt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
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
