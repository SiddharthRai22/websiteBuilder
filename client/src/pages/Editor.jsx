import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { serverUrl } from "../config";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  MessageSquare,
  Monitor,
  Rocket,
  Send,
  X,
} from "lucide-react";
import { AnimatePresence, motion as Motion } from "motion/react";
import Editor from "@monaco-editor/react";

const THINKING_STEPS = [
  "Understanding your request...",
  "Planning the layout...",
  "Optimizing responsiveness...",
  "Adding smooth transitions...",
  "Finalizing your website...",
];

const WebsiteEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [website, setWebsite] = useState(null);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  const iframeRef = useRef(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [thinkingIndex, setThinkingIndex] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleUpdate = async () => {
    if (!prompt.trim() || updateLoading) return;
    setUpdateLoading(true);
    const text = prompt;
    setPrompt("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    try {
      const result = await axios.post(
        `${serverUrl}/api/website/update/${id}`,
        { prompt: text },
        { withCredentials: true }
      );
      setUpdateLoading(false);
      setMessages((m) => [...m, { role: "ai", content: result.data.message }]);
      setCode(result.data.code);
    } catch (err) {
      setUpdateLoading(false);
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          content:
            err.response?.data?.message ||
            "Unable to apply update. Please try again.",
        },
      ]);
      console.log(err.response?.data);
    }
  };

  const handleDeploy = async () => {
    setDeploying(true);
    try {
      const result = await axios.get(
        `${serverUrl}/api/website/deploy/${website._id}`,
        { withCredentials: true }
      );
      setWebsite((prev) =>
        prev ? { ...prev, deployed: true, deployUrl: result.data.url } : prev
      );
      window.open(`${result.data.url}`, "_blank");
    } catch (err) {
      console.log(err);
    } finally {
      setDeploying(false);
    }
  };

  const handleCopyCode = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  useEffect(() => {
    if (!updateLoading) return;
    const interval = setInterval(() => {
      setThinkingIndex((idx) => (idx + 1) % THINKING_STEPS.length);
    }, 1200);

    return () => clearInterval(interval);
  }, [updateLoading]);

  useEffect(() => {
    const handleGetWebsite = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/website/get-by-id/${id}`,
          { withCredentials: true }
        );
        setWebsite(result.data);
        setCode(result.data.latestCode);
        setMessages(result.data.conversation || []);
      } catch (err) {
        console.log(err);
        setError(err.response?.data?.message || "Failed to load website");
      }
    };
    handleGetWebsite();
  }, [id]);

  useEffect(() => {
    if (!iframeRef.current || !code) return;

    const blob = new Blob([code], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    iframeRef.current.src = url;

    return () => URL.revokeObjectURL(url);
  }, [code]);

  if (error) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#f7f4ed] text-[#1c1c1c] px-6 text-center">
        <p className="text-lg font-semibold mb-2">Unable to open editor</p>
        <p className="text-sm text-[#5f5f5d] mb-6">{error}</p>
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="btn-dark text-sm font-normal"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!website) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#f7f4ed] text-[#5f5f5d] text-base">
        Loading your website workspace...
      </div>
    );
  }

  const renderChatBody = () => (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] ${
              m.role === "user" ? "ml-auto" : "mr-auto"
            }`}
          >
            <div
              className={`px-3.5 py-2.5 rounded-[12px] text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-[#1c1c1c] text-[#fcfbf8]"
                  : "bg-[#f7f4ed] border border-[#eceae4] text-[#1c1c1c]"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {updateLoading && (
          <div className="max-w-[88%] mr-auto">
            <div className="px-3.5 py-2.5 rounded-[12px] text-xs bg-[#f7f4ed] border border-[#eceae4] text-[#5f5f5d]">
              {THINKING_STEPS[thinkingIndex]}
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#eceae4] bg-[#f7f4ed]">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Describe a change (25 credits)..."
            className="warm-input flex-1 px-3.5 py-2.5 text-sm"
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleUpdate();
              }
            }}
            value={prompt}
          />
          <button
            type="button"
            aria-label="Send update prompt"
            className="btn-dark px-3.5 py-2.5 inline-flex items-center justify-center shrink-0 disabled:opacity-50"
            disabled={updateLoading || !prompt.trim()}
            onClick={handleUpdate}
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="h-screen w-screen flex bg-[#f7f4ed] text-[#1c1c1c] overflow-hidden">
      <aside className="hidden lg:flex w-[380px] flex-col border-r border-[#eceae4] bg-[#f7f4ed] shrink-0">
        <div className="h-14 px-4 flex items-center gap-3 border-b border-[#eceae4]">
          <button
            type="button"
            aria-label="Back to dashboard"
            onClick={() => navigate("/dashboard")}
            className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition shrink-0"
          >
            <ArrowLeft size={15} />
          </button>
          <span className="font-semibold text-sm truncate text-[#1c1c1c]">
            {website.title}
          </span>
        </div>
        {renderChatBody()}
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex h-14 px-4 justify-between items-center border-b border-[#eceae4] bg-[#f7f4ed] gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Back to dashboard"
              onClick={() => navigate("/dashboard")}
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition shrink-0"
            >
              <ArrowLeft size={15} />
            </button>
            <span className="text-xs font-normal text-[#5f5f5d] whitespace-nowrap">
              Live Preview
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {website.deployed && website.deployUrl ? (
              <a
                href={website.deployUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost inline-flex items-center gap-1.5 text-xs font-normal whitespace-nowrap"
              >
                <span>View Live</span>
                <ArrowUpRight size={13} />
              </a>
            ) : (
              <button
                type="button"
                disabled={deploying}
                className="btn-dark inline-flex items-center gap-1.5 text-xs font-normal whitespace-nowrap disabled:opacity-60"
                onClick={handleDeploy}
              >
                <Rocket size={13} />
                <span>{deploying ? "Publishing..." : "Deploy"}</span>
              </button>
            )}

            <button
              type="button"
              aria-label="Open AI chat"
              className="w-9 h-9 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition lg:hidden"
              onClick={() => setShowChat(true)}
            >
              <MessageSquare size={16} />
            </button>

            <button
              type="button"
              className="btn-cream inline-flex items-center gap-1.5 text-xs font-normal border border-[#eceae4] whitespace-nowrap"
              onClick={() => setShowCode(true)}
            >
              <Code2 size={15} />
              <span className="hidden sm:inline">Code</span>
            </button>

            <button
              type="button"
              aria-label="Full screen preview"
              className="w-9 h-9 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/4 transition"
              onClick={() => setShowFullPreview(true)}
            >
              <Monitor size={16} />
            </button>
          </div>
        </div>

        <iframe
          title="Website Preview"
          ref={iframeRef}
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="flex-1 w-full bg-white border-none"
        />
      </div>

      <AnimatePresence>
        {showChat && (
          <Motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999] bg-[#f7f4ed] flex flex-col overflow-hidden"
          >
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#eceae4]">
              <span className="font-semibold text-sm truncate text-[#1c1c1c]">
                {website.title}
              </span>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setShowChat(false)}
                className="w-9 h-9 flex items-center justify-center rounded-[6px] text-[#1c1c1c] hover:bg-[#1c1c1c]/5"
              >
                <X size={18} />
              </button>
            </div>
            {renderChatBody()}
          </Motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCode && (
          <Motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 w-full lg:w-[46%] z-[9999] bg-[#f7f4ed] border-l border-[#eceae4] flex flex-col shadow-[0_20px_60px_rgba(28,28,28,0.18)]"
          >
            <div className="h-12 px-4 flex justify-between items-center border-b border-[#eceae4] bg-[#f7f4ed]">
              <span className="font-mono-code text-xs text-[#1c1c1c]">
                index.html
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="btn-cream inline-flex items-center gap-1.5 text-xs border border-[#eceae4]"
                >
                  {copiedCode ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedCode ? "Copied" : "Copy HTML"}</span>
                </button>
                <button
                  type="button"
                  aria-label="Close code editor"
                  onClick={() => setShowCode(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-[6px] text-[#1c1c1c] hover:bg-[#1c1c1c]/5 transition"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#1e1e1e]">
              <Editor
                theme="vs-dark"
                value={code}
                language="html"
                onChange={(v) => setCode(v ?? "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  wordWrap: "on",
                }}
              />
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFullPreview && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[9999] bg-[#f7f4ed] flex flex-col"
          >
            <div className="h-12 px-4 flex items-center justify-between border-b border-[#eceae4] bg-[#f7f4ed]">
              <span className="text-sm text-[#1c1c1c] truncate">
                {website.title} · Full Preview
              </span>

              <button
                type="button"
                aria-label="Exit full screen preview"
                onClick={() => setShowFullPreview(false)}
                className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#eceae4] text-[#1c1c1c] hover:bg-[#1c1c1c]/5 transition"
              >
                <X size={17} />
              </button>
            </div>

            <iframe
              title="Full Website Preview"
              srcDoc={code}
              sandbox="allow-scripts allow-same-origin allow-forms"
              className="flex-1 w-full bg-white border-none"
            />
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WebsiteEditor;
