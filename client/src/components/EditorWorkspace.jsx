import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Code2, MessageSquare, Monitor, Smartphone, Globe, RefreshCw, Share2, Check } from "lucide-react";
import Editor from "@monaco-editor/react";
import "./EditorWorkspace.css";

const STORAGE_KEY = "webgen-editor-chat-width";

export default function EditorWorkspace({ title, chat, code, setCode, preview, onBack, onDeploy, deployed, deploying, deployFeedback, onRename, nameError, onRefresh }) {
  const workspace = useRef(null);
  const [width, setWidth] = useState(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return saved >= 280 ? saved : null;
  });
  const [mode, setMode] = useState("preview");
  const [mobileTab, setMobileTab] = useState("chat");
  const [phone, setPhone] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [viewport, setViewport] = useState(window.innerWidth);
  const [name, setName] = useState(title);
  const cancelName = useRef(false);
  useEffect(() => setName(title), [title]);
  useEffect(() => {
    const resize = () => setViewport(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const clamp = (n) => Math.min(viewport * .5, Math.max(Math.min(280, viewport * .5), n));
  const current = clamp(width ?? viewport * .3);
  const save = (n) => {
    const next = clamp(n);
    setWidth(next);
    localStorage.setItem(STORAGE_KEY, String(next));
  };
  const reset = () => {
    setWidth(null);
    localStorage.removeItem(STORAGE_KEY);
  };
  const select = (tab) => {
    if (viewport < 768) setMobileTab(tab);
    if (tab !== "chat") setMode(tab);
  };
  return (
    <div className="editor-workspace" style={{ "--chat-width": `${current}px` }}>
      <header className="editor-top">
        <div className="editor-back-area">
          <button className="editor-icon" onClick={onBack} aria-label="Back to dashboard"><ArrowLeft size={17} /></button>
        </div>
        <div className="editor-top-left">
          <nav className="editor-tabs" aria-label="Editor views">
            {(viewport < 768 ? ["chat", "code", "preview"] : ["code", "preview"]).map((tab) => (
              <button key={tab} title={tab[0].toUpperCase() + tab.slice(1)} aria-label={tab[0].toUpperCase() + tab.slice(1)}
                aria-pressed={(viewport < 768 ? mobileTab : mode) === tab}
                className={((viewport < 768 ? mobileTab : mode) === tab) ? "active" : ""} onClick={() => select(tab)}>
                {tab === "chat" ? <MessageSquare size={14} /> : tab === "code" ? <Code2 size={16} /> : <Globe size={16} />}
                <span>{tab}</span>
              </button>
            ))}
          </nav>
          <div className="editor-device">
            <button className="editor-icon" onClick={() => setPhone(!phone)} aria-label="Toggle preview device">{phone ? <Smartphone size={17} /> : <Monitor size={17} />}</button>
          </div>
          <div className="editor-address">
            <button className="editor-icon" onClick={onRefresh} aria-label="Refresh preview"><RefreshCw size={16} /></button>
            <input aria-label="Website name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)}
              onBlur={() => { if (cancelName.current || !name.trim()) { cancelName.current = false; setName(title); } else onRename(name); }}
              onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); if (e.key === "Escape") { cancelName.current = true; e.currentTarget.blur(); } }} />
          </div>
          <button className="editor-deploy" onClick={onDeploy} disabled={deploying}>
            {deployed && (deployFeedback === "Link copied" ? <Check size={14} /> : <Share2 size={14} />)}
            {deploying ? "Deploying..." : deployed ? deployFeedback === "Link copied" ? "Link Copied" : "Share Link" : "Deploy"}
          </button>
          {deployFeedback && deployFeedback !== "Link copied" && <span className="editor-deploy-feedback" role="status">{deployFeedback}</span>}
        </div>
      </header>
      {nameError && <div role="alert">{nameError}</div>}
      <div className={`editor-split${dragging ? " dragging" : ""}`} ref={workspace} style={{ "--chat-width": `${current}px` }} data-mobile-tab={mobileTab}>
        <aside className="editor-chat">
          {chat}
        </aside>
        <div className="editor-divider" role="separator" tabIndex={0} aria-label="Resize chat pane"
          aria-orientation="vertical" aria-valuemin={Math.min(280, viewport * .5)} aria-valuemax={viewport * .5} aria-valuenow={Math.round(current)}
          onDoubleClick={reset}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); }}
          onPointerMove={(e) => { if (dragging) save(e.clientX - workspace.current.getBoundingClientRect().left); }}
          onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}
          onLostPointerCapture={() => setDragging(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); save(current + (e.key === "ArrowRight" ? 16 : -16)); }
            if (e.key === "Home") { e.preventDefault(); reset(); }
          }} />
        <section className="editor-stage">
          <div className="editor-stage-tools" hidden>
            <span>{mode === "code" ? "Code files" : "Live preview"}</span>
            <div className="editor-tabs">
              <button className={!phone ? "active" : ""} onClick={() => setPhone(false)} aria-label="Desktop preview"><Monitor size={16} /></button>
              <button className={phone ? "active" : ""} onClick={() => setPhone(true)} aria-label="Mobile preview"><Smartphone size={16} /></button>
            </div>
          </div>
          <div className="editor-frame">
            <div className={`editor-preview${phone ? " phone" : ""}`}>{preview}</div>
            <div className={`editor-code${mode === "code" ? " open" : ""}`} inert={mode !== "code"}>
              <div className="editor-file">index.html</div>
              <Editor theme="vs-light" value={code} language="html" onChange={(v) => setCode(v)} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
