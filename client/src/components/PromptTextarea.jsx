import React, { useEffect, useState } from "react";

const endings = ["build a landing page for my...", "create a dashboard to...", "build a web app that...", "design a modern website for..."];

export default function PromptTextarea(props) {
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [focused, setFocused] = useState(false);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const size = window.matchMedia("(max-width: 767px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => setMobile(size.matches);
    const preference = () => setReduced(motion.matches);
    size.addEventListener("change", resize);
    motion.addEventListener("change", preference);
    return () => { size.removeEventListener("change", resize); motion.removeEventListener("change", preference); };
  }, []);
  const sentence = mobile ? endings[index][0].toUpperCase() + endings[index].slice(1) : "Ask WebGen.ai to " + endings[index];
  const prefix = mobile ? "" : "Ask WebGen.ai to ";
  const ending = sentence.slice(prefix.length);
  useEffect(() => {
    if (props.value || focused || reduced || props.disabled) return;
    const delay = deleting ? (count === 0 ? 300 : 30) : count === ending.length ? 1000 : 50;
    const timer = setTimeout(() => {
      if (deleting && count === 0) { setIndex((i) => (i + 1) % endings.length); setDeleting(false); }
      else if (!deleting && count === ending.length) setDeleting(true);
      else setCount((n) => Math.max(0, Math.min(ending.length, n + (deleting ? -1 : 1))));
    }, delay);
    return () => clearTimeout(timer);
  }, [props.value, props.disabled, focused, reduced, deleting, count, ending.length]);
  return <textarea {...props} aria-label="Describe the website you want to create"
    placeholder={focused || reduced ? sentence : prefix + ending.slice(0, count)}
    onFocus={() => setFocused(true)}
    onBlur={() => { setFocused(false); if (!props.value) { setCount(0); setDeleting(false); } }} />;
}
