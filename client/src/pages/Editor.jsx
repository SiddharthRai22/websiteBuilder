import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { serverUrl } from "../App";
import { ArrowUp } from "lucide-react";
import EditorWorkspace from "../components/EditorWorkspace";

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
      <div className="h-screen flex items-center justify-center bg-[#faf8fd] text-obsidian text-[16px] px-6 text-center">
        {error}
      </div>
    );
  }

  if (!website) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-3 bg-[#faf8fd] text-[#666666] text-[14px]">
        <div className="w-5 h-5 rounded-full border-2 border-[#eaebee] border-t-[#121212] animate-spin" />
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
              className={`studio-message px-4 py-2.5 text-[14px] leading-[1.5] ${
                m.role === "user"
                  ? "bg-carbon text-[#ffffff]"
                  : "bg-[#ffffff] border border-[#eaebee] text-obsidian"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {updateLoading && (
          <div className="max-w-[88%] mr-auto">
            <div className="px-4 py-2.5 rounded-[8px] text-[13px] bg-[#ffffff] border border-[#eaebee] text-[#666666] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-carbon animate-pulse" />
              <span>{thinkingSteps[thinkingIndex]}</span>
            </div>
          </div>
        )}
      </div>

      <div className="studio-composer">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleUpdate();
          }}
          className="flex items-center gap-2 rounded-[8px] bg-[#ffffff] border border-[#eaebee] p-1.5 focus-within:border-[rgba(0,0,0,0.4)] focus-within:shadow-control transition-all"
        >
          <input
            placeholder="Ask WebGen.ai to make a change..."
            className="flex-1 bg-transparent px-3 py-2 text-[14px] text-obsidian placeholder-[#666666] outline-none"
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
          />
          <button
            type="submit"
            className="btn-inset-dark p-2 disabled:opacity-40 cursor-pointer"
            disabled={updateLoading || !prompt.trim()}
            aria-label="Send prompt"
          >
            <ArrowUp size={15} />
          </button>
        </form>
      </div>
    </>
  );

  return (
    <EditorWorkspace
      title={website.title}
      chat={chatBody}
      code={code}
      setCode={setCode}
      onBack={() => navigate("/dashboard")}
      onDeploy={handleDeploy}
      deployed={website.deployed}
      preview={<iframe ref={iframeRef} title="Website Preview"
        sandbox="allow-scripts allow-same-origin allow-forms" className="editor-iframe" />}
    />
  );
};

export default WebsiteEditor;
