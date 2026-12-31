import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Layers3, MousePointer2, PenTool, Shapes, Sparkles } from "lucide-react";
import webgenLogo from "../assets/logo.png";

const SHOWCASE_PROMPT = "Create a travel portfolio with a warm sunset feel.";

export const HeroScatter = () => (
  <div className="hero-scatter" aria-hidden="true">
    <PenTool className="scatter-one" size={32} />
    <Shapes className="scatter-two" size={30} />
    <MousePointer2 className="scatter-three" size={34} />
    <Layers3 className="scatter-four" size={32} />
  </div>
);

const sunsetArt = <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="showcase-sunset-sky" x2="0" y2="1"><stop stopColor="#e7b5aa"/><stop offset=".58" stopColor="#f4c79d"/><stop offset="1" stopColor="#f9e5b7"/></linearGradient></defs>
  <rect width="1200" height="520" fill="url(#showcase-sunset-sky)"/><circle cx="840" cy="190" r="74" fill="#fbe8b4" opacity=".92"/>
  <path d="M0 330Q190 220 390 325T790 310T1200 280V520H0Z" fill="#d99c86" opacity=".72"/><path d="M0 390Q220 295 470 385T900 360T1200 350V520H0Z" fill="#bd806e" opacity=".62"/><path d="M0 445Q270 360 530 435T980 415T1200 400V520H0Z" fill="#a96659" opacity=".36"/>
</svg>;

export const StudioShowcase = () => {
  const railRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [step, setStep] = useState(0);
  const [typedPrompt, setTypedPrompt] = useState("");
  const reducedMotion = useReducedMotion();
  const shouldReduceMotion = reducedMotion !== false;

  useEffect(() => {
    const node = railRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedPrompt(SHOWCASE_PROMPT);
      setStep(5);
      return;
    }
    if (!inView) return;
    let cancelled = false;
    const timers = new Set();
    const wait = (ms) => new Promise((resolve) => {
      const timer = window.setTimeout(() => { timers.delete(timer); resolve(); }, ms);
      timers.add(timer);
    });
    const play = async () => {
      while (!cancelled) {
        setStep(0); setTypedPrompt("");
        for (let i = 1; i <= SHOWCASE_PROMPT.length && !cancelled; i += 1) {
          setTypedPrompt(SHOWCASE_PROMPT.slice(0, i));
          await wait(42);
        }
        if (cancelled) break;
        setStep(1); await wait(1050);
        setStep(2); await wait(700);
        setStep(3); await wait(700);
        setStep(4); await wait(1000);
        setStep(5); await wait(3000);
      }
    };
    play();
    return () => { cancelled = true; timers.forEach(window.clearTimeout); timers.clear(); };
  }, [inView, shouldReduceMotion]);

  return (
  <motion.section ref={railRef} className="showcase-rail" aria-label="Website studio preview" initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, ease: "easeOut" }}>
    <header className="showcase-heading">
      <h2>Watch your idea come <em>alive</em></h2>
    </header>
    <div className="showcase-landscape">
      <div className="showcase-outside-scene">{sunsetArt}</div>
      <div className="showcase-window" aria-hidden="true">
        <div className="showcase-chrome">
          <span className="window-dots"><i /><i /><i /></span>
          <span>WebGen Studio</span>
          <span>Preview</span>
        </div>
        <div className="showcase-workspace">
          <div className="showcase-chat">
            <div className="flex items-center gap-2"><img className="showcase-chat-logo" src={webgenLogo} alt="" /><span className="showcase-chat-title">Studio chat</span></div>
            <p className="showcase-chat-subtitle">Project brief</p>
            <div className="showcase-message">{step === 1 ? "Creating..." : typedPrompt}</div>
            <div className={`showcase-reply${step < 5 ? " is-pending" : ""}`}><Sparkles size={14} className="shrink-0" /><span>{step >= 5 ? "Your website is ready." : step === 1 ? "Creating..." : ""}</span></div>
          </div>
          <div className="showcase-preview">
            <div className="sample-site">
              {step >= 2 && <div className="sample-nav"><strong>Sunset Studio</strong><span>Work &nbsp; About &nbsp; Contact</span></div>}
              <div className={`sample-hero${step < 3 ? " is-waiting" : ""}`}>
                {sunsetArt}
                {step >= 4 && <div className="sample-hero-copy"><small>Travel portfolio</small><strong>Find your<br />golden hour.</strong></div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="showcase-caption"><span>WebGen Studio preview</span><span>Prompt · Edit · Publish</span></div>
  </motion.section>
  );
};

const concepts = [
  { title: "Architecture portfolio", category: "Editorial · Portfolio", type: "architecture" },
  { title: "Specialty coffee", category: "Hospitality · Brand site", type: "coffee" },
  { title: "SaaS analytics", category: "Technology · Landing page", type: "analytics" },
  { title: "Designer journal", category: "Creative · Editorial", type: "journal" },
];

const ConceptArt = ({ type }) => {
  if (type === "architecture") return (
    <svg className="concept-art" viewBox="0 0 320 205" aria-hidden="true">
      <path fill="#b9d6d8" d="M0 0h320v205H0z" />
      <path fill="#d6d2b9" d="M0 141 320 114v91H0z" />
      <path fill="#e8ddc1" d="m46 83 152-36 92 26-157 37z" />
      <path fill="#bda989" d="m46 83 87 27v58l-87-22z" />
      <path fill="#d1c09c" d="m133 110 157-37v63l-157 32z" />
      <path fill="#5b7775" d="m148 116 125-29v39l-125 27z" />
      <path d="m175 110 0 37m29-44v37m31-44v37m-82-10 115-27" stroke="#c8c3a7" strokeWidth="3" />
      <path fill="#85916a" d="M0 166c61-13 105-12 160 9 59 22 109 6 160-5v35H0z" />
      <path d="m19 27 44-2" stroke="#fff" strokeWidth="2" opacity=".7" />
    </svg>
  );
  if (type === "coffee") return (
    <svg className="concept-art" viewBox="0 0 320 205" aria-hidden="true">
      <path fill="#b87546" d="M0 0h320v205H0z" />
      <path fill="#d59b69" d="M0 145 320 102v103H0z" />
      <ellipse cx="179" cy="167" rx="91" ry="20" fill="#805139" opacity=".5" />
      <ellipse cx="169" cy="150" rx="80" ry="25" fill="#f2d7a8" />
      <path d="M219 79c39-4 45 43 8 49l-6-13c22-3 21-25 1-24z" fill="#f1d5a2" />
      <path d="M105 78h119l-9 52c-6 28-88 28-99 0z" fill="#efd2a0" />
      <ellipse cx="164" cy="78" rx="60" ry="22" fill="#f8e3bd" />
      <ellipse cx="164" cy="78" rx="50" ry="16" fill="#76482e" />
      <path d="M136 78c14-11 25 11 29 1 8-12 25-11 31-3-17 1-25 12-32 13-9-2-16-10-28-11z" fill="#e8b985" />
      <path d="M22 24h40m-40 7h24" stroke="#f3d3aa" strokeWidth="2" />
    </svg>
  );
  if (type === "analytics") return (
    <svg className="concept-art" viewBox="0 0 320 205" aria-hidden="true">
      <path fill="#746bd2" d="M0 0h320v205H0z" />
      <path fill="#958de9" d="m0 153 320-76v128H0z" />
      <rect x="29" y="30" width="264" height="148" rx="9" fill="#e9e7ff" />
      <path d="M29 42q0-12 12-12h240q12 0 12 12v12H29z" fill="#faf9ff" />
      <g fill="#b1a9eb"><circle cx="42" cy="42" r="3"/><circle cx="52" cy="42" r="3"/><circle cx="62" cy="42" r="3"/></g>
      <rect x="43" y="67" width="58" height="8" rx="4" fill="#7870ce" />
      <rect x="43" y="83" width="41" height="5" rx="2" fill="#b7b2e7" />
      <path d="M44 150h231M44 130h231M44 110h231" stroke="#d0cbf0" />
      <path d="m45 146 31-14 23 7 29-27 25 11 26-24 27 13 26-25 40-10" fill="none" stroke="#6456c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <svg className="concept-art" viewBox="0 0 320 205" aria-hidden="true">
      <path fill="#e8b3b0" d="M0 0h320v205H0z" />
      <path fill="#d89091" d="m0 156 320-29v78H0z" />
      <g transform="rotate(-9 160 100)">
        <rect x="73" y="15" width="172" height="178" rx="3" fill="#f5d9bb" />
        <path d="M83 25h152v32H83z" fill="#ad535f" />
        <text x="89" y="48" fill="#fae5ca" fontFamily="Figtree, sans-serif" fontWeight="600" fontSize="21">FORM / NOTES</text>
        <path d="M85 67h148v111H85z" fill="#e7a17f" />
        <path d="M159 169c-8-40-1-72 18-99-4 38-3 70-18 99z" fill="#a45062" />
        <path d="M160 143c-32-2-49-19-54-44 26 7 44 20 54 44zm4-17c28-6 45-24 51-46-27 9-43 25-51 46z" fill="#b9636b" />
        <path d="M159 163c-19-6-29-17-34-33 20 6 32 17 34 33zm5-20c21-6 34-18 41-35-23 8-35 18-41 35z" fill="#c87875" />
      </g>
    </svg>
  );
};

export const ConceptGallery = () => (
  <section className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-20">
    <div className="concept-heading">
      <h2>Website <em>concepts</em></h2>
      <p>A few visual directions to inspire your next prompt.</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {concepts.map((concept) => (
        <article className="concept-card" key={concept.type}>
          <ConceptArt type={concept.type} />
          <div className="concept-caption"><strong>{concept.title}</strong><span>{concept.category}</span></div>
        </article>
      ))}
    </div>
  </section>
);
