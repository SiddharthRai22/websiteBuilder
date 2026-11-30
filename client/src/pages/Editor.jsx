import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { serverUrl } from "../App";
import {
  Rocket,
  Code2,
  Monitor,
  Send,
  X,
  MessageSquare,
  ArrowLeft,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Editor from "@monaco-editor/react";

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
  const [thinkingIndex, setThinkingIndex] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const thinkingSteps = [
    "Understanding your request...",
    "Planning the layout...",
    "Optimizing responsiveness...",
    "Adding smooth animations...",
    "Finalizing your website...",
  ];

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
        { withCredentials: true },
      );
      setUpdateLoading(false);
      setMessages((m) => [...m, { role: "ai", content: result.data.message }]);
      setCode(result.data.code);
    } catch (error) {
      setUpdateLoading(false);
      console.log(error.response?.data);
    }
  };

  const handleDeploy = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/website/deploy/${website._id}`,
        { withCredentials: true },
      );
      window.open(`${result.data.url}`, "_blank");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!updateLoading) return;
    const i = setInterval(() => {
      setThinkingIndex((i) => (i + 1) % thinkingSteps.length);
    }, 1200);

    return () => clearInterval(i);
  }, [updateLoading]);

  useEffect(() => {
    const handleGetWebsite = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/website/get-by-id/${id}`,
          { withCredentials: true },
        );
        setWebsite(result.data);
        setCode(result.data.latestCode);
        setMessages(result.data.conversation);
      } catch (error) {
        console.log(error);
        setError(error.response?.data?.message || "Failed to load website");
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
      <div className="h-screen flex items-center justify-center bg-[#111111] text-[#D1FF00] text-xs uppercase tracking-[0.05em] px-6 text-center">
        {error}
      </div>
    );
  }

  if (!website) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-3 bg-[#111111] text-[#A1A1AA] text-xs uppercase tracking-[0.05em]">
        <div className="w-5 h-5 rounded-full border-2 border-[#333333] border-t-[#D1FF00] animate-spin" />
        <span>Loading studio...</span>
      </div>
    );
  }

  const chatBody = (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-3.5">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] ${
              m.role === "user" ? "ml-auto" : "mr-auto"
            }`}
          >
            <div
              className={`px-4 py-2.5 rounded-2xl text-sm font-light leading-[1.5] ${
                m.role === "user"
                  ? "bg-[#D1FF00] text-[#111111] font-normal"
                  : "bg-[#1A1A1A] border border-[#333333] text-[#F5F5F0]"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {updateLoading && (
          <div className="max-w-[88%] mr-auto">
            <div className="px-4 py-2.5 rounded-2xl text-xs uppercase tracking-[0.05em] bg-[#1A1A1A] border border-[#333333] text-[#D1FF00] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D1FF00] animate-pulse" />
              <span>{thinkingSteps[thinkingIndex]}</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#333333] bg-[#111111]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleUpdate();
          }}
          className="flex items-center gap-2 rounded-xl bg-[#1A1A1A] border border-[#333333] p-1.5 focus-within:border-[#D1FF00] transition-colors"
        >
          <input
            placeholder="Describe a change to your site..."
            className="flex-1 bg-transparent px-3 py-2 text-sm font-light text-[#F5F5F0] placeholder-[#555555] outline-none"
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
          />
          <button
            type="submit"
            className="p-2.5 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] transition-colors disabled:opacity-50 cursor-pointer"
            disabled={updateLoading || !prompt.trim()}
            aria-label="Send prompt"
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </>
  );

  return (
    <div className="h-screen w-screen flex bg-[#111111] text-[#F5F5F0] overflow-hidden">
      {/* Desktop Chat Sidebar */}
      <aside className="hidden lg:flex w-[380px] flex-col border-r border-[#333333] bg-[#111111]">
        <Header />
        {chatBody}
      </aside>

      {/* Preview Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex h-14 px-4 justify-between items-center border-b border-[#333333] bg-[#111111]">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="lg:hidden p-1.5 rounded-xl text-[#A1A1AA] hover:text-[#F5F5F0] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D1FF00]" />
              <span className="text-xs uppercase tracking-[0.05em] text-[#A1A1AA]">
                Live Preview
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!website.deployed && (
              <button
                type="button"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] transition-colors cursor-pointer"
                onClick={handleDeploy}
              >
                <Rocket size={13} />
                <span>Deploy</span>
              </button>
            )}

            <button
              type="button"
              className="p-2 rounded-xl bg-[#1A1A1A] border border-[#333333] text-[#F5F5F0] hover:border-[#D1FF00] transition-colors lg:hidden cursor-pointer"
              onClick={() => setShowChat(true)}
              aria-label="Open AI chat"
            >
              <MessageSquare size={15} />
            </button>

            <button
              type="button"
              className="p-2 rounded-xl bg-[#1A1A1A] border border-[#333333] text-[#F5F5F0] hover:border-[#D1FF00] transition-colors cursor-pointer"
              onClick={() => setShowCode(true)}
              aria-label="View HTML code"
            >
              <Code2 size={15} />
            </button>
            <button
              type="button"
              className="p-2 rounded-xl bg-[#1A1A1A] border border-[#333333] text-[#F5F5F0] hover:border-[#D1FF00] transition-colors cursor-pointer"
              onClick={() => setShowFullPreview(true)}
              aria-label="Fullscreen preview"
            >
              <Monitor size={15} />
            </button>
          </div>
        </div>
        <iframe
          ref={iframeRef}
          title="Website Preview"
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="flex-1 w-full bg-white border-none"
        />
      </div>

      {/* Mobile Chat Drawer */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#111111] flex flex-col overflow-hidden"
          >
            <Header onclose={() => setShowChat(false)} />
            {chatBody}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Code Drawer */}
      <AnimatePresence>
        {showCode && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 w-full lg:w-[46%] z-[9999] bg-[#111111] border-l border-[#333333] flex flex-col"
          >
            <div className="h-14 px-4 flex justify-between items-center border-b border-[#333333] bg-[#1A1A1A]">
              <span className="text-xs uppercase tracking-[0.05em] text-[#D1FF00] font-mono">
                index.html
              </span>

              <button
                type="button"
                onClick={() => setShowCode(false)}
                className="p-1.5 rounded-xl text-[#A1A1AA] hover:text-[#111111] hover:bg-[#D1FF00] transition-colors cursor-pointer"
                aria-label="Close code editor"
              >
                <X size={16} />
              </button>
            </div>
            <Editor
              theme="vs-dark"
              value={code}
              language="html"
              onChange={(v) => setCode(v)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Preview Modal */}
      <AnimatePresence>
        {showFullPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-[#111111] flex flex-col"
          >
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#333333] bg-[#1A1A1A]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D1FF00]" />
                <span className="text-xs uppercase tracking-[0.05em] text-[#F5F5F0]">
                  Fullscreen Preview
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowFullPreview(false)}
                className="p-2 rounded-xl bg-[#111111] border border-[#333333] text-[#F5F5F0] hover:border-[#D1FF00] transition-colors cursor-pointer"
                aria-label="Exit fullscreen preview"
              >
                <X size={15} />
              </button>
            </div>

            <iframe
              title="Fullscreen Website Preview"
              srcDoc={code}
              sandbox="allow-scripts allow-same-origin allow-forms"
              className="flex-1 w-full bg-white border-none"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  function Header({ onclose }) {
    return (
      <div className="h-14 px-4 flex items-center justify-between gap-3 border-b border-[#333333] bg-[#111111]">
        <div className="flex items-center gap-2.5 min-w-0">
          {!onclose && (
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="p-1.5 rounded-xl text-[#A1A1AA] hover:text-[#111111] hover:bg-[#D1FF00] transition-colors cursor-pointer shrink-0"
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={15} />
            </button>
          )}
          <span className="text-sm font-normal text-[#F5F5F0] truncate">
            {website.title}
          </span>
        </div>
        {onclose && (
          <button
            type="button"
            onClick={onclose}
            className="p-1.5 rounded-xl text-[#A1A1AA] hover:text-[#111111] hover:bg-[#D1FF00] transition-colors cursor-pointer"
            aria-label="Close chat"
          >
            <X size={16} />
          </button>
        )}
      </div>
    );
  }
};

export default WebsiteEditor;
