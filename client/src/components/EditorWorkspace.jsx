import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Code2, MessageSquare, Monitor, Smartphone, Rocket, Eye } from "lucide-react";
import Editor from "@monaco-editor/react";
import "./EditorWorkspace.css";

const STORAGE_KEY = "webgen-editor-chat-width";

export default function EditorWorkspace({ title, chat, code, setCode, preview, onBack, onDeploy, deployed }) {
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
    <div className="editor-workspace">
      <header className="editor-top">
        <div className="editor-top-left">
          <button className="editor-icon" onClick={onBack} aria-label="Back to dashboard"><ArrowLeft size={17} /></button>
          <nav className="editor-tabs" aria-label="Editor views">
            {["chat", "code", "preview"].map((tab) => (
              <button key={tab} className={((viewport < 768 ? mobileTab : mode) === tab) ? "active" : ""} onClick={() => select(tab)}>
                {tab === "chat" ? <MessageSquare size={14} /> : tab === "code" ? <Code2 size={14} /> : <Eye size={14} />}
                <span>{tab}</span>
              </button>
            ))}
          </nav>
        </div>
        <strong className="editor-title">{title}</strong>
        {!deployed && <button className="editor-deploy" onClick={onDeploy}><Rocket size={15} /> Deploy</button>}
      </header>
      <div className={`editor-split${dragging ? " dragging" : ""}`} ref={workspace} style={{ "--chat-width": `${current}px` }} data-mobile-tab={mobileTab}>
        <aside className="editor-chat">
          <div className="editor-chat-header"><MessageSquare size={16} /> Studio chat</div>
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
          <div className="editor-stage-tools">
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
