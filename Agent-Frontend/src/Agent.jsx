import { useEffect, useRef, useState } from "react";

const Agent = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  const suggestions = [
    "What can you help me with?",
    "Write a Python function",
    "Explain how APIs work",
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const sendMessage = async (text) => {
    const msg = text || message;
    if (!msg.trim() || loading) return;

    setChat((prev) => [...prev, { role: "user", content: msg }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });
      const data = await response.json();
      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.error ? `❌ ${data.error}` : data.reply,
        },
      ]);
    } catch {
      setChat((prev) => [
        ...prev,
        { role: "assistant", content: "❌ Failed to connect to AI server." },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="h-screen flex" style={{ background: "#000000" }}>
      {/* ── Left: Chat Panel ── */}
      <div
        className="w-full md:w-1/2 flex flex-col border-r"
        style={{ background: "#000000", borderColor: "#0d1b2e" }}
      >
        {/* Header */}
        <div
          className="px-5 py-3 flex items-center justify-between border-b"
          style={{ background: "#020c1b", borderColor: "#0d1b2e" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
              style={{ background: "#0d1b2e" }}
            >
              🤖
            </div>
            <span className="font-medium text-sm" style={{ color: "#ffffff" }}>
              AI Agent
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: "#3b82f6" }}
            ></span>
            <span className="text-xs" style={{ color: "#aaaaaa" }}>
              Online
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-md ml-2"
              style={{ background: "#0d1b2e", color: "#3b82f6" }}
            >
              Cohere · command-a
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
          {chat.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <div className="text-4xl">💬</div>
              <p className="font-medium" style={{ color: "#ffffff" }}>
                Ask me anything
              </p>
              <p className="text-sm" style={{ color: "#aaaaaa" }}>
                Powered by FastAPI + React
              </p>
              <div className="flex flex-wrap gap-2 justify-center mt-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-xs rounded-full px-3 py-1.5 border transition"
                    style={{
                      borderColor: "#0d1b2e",
                      color: "#3b82f6",
                      background: "#020c1b",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = "#3b82f6")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor = "#0d1b2e")
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {chat.map((msg, i) => (
            <div
              key={i}
              className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                style={{
                  background: msg.role === "user" ? "#0d1b2e" : "#020c1b",
                }}
              >
                {msg.role === "user" ? "🧑" : "🤖"}
              </div>
              <div
                className="max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words"
                style={
                  msg.role === "user"
                    ? {
                        background: "#1d4ed8",
                        color: "#ffffff",
                        borderBottomRightRadius: "4px",
                      }
                    : {
                        background: "#040f1f",
                        color: "#ffffff",
                        border: "1px solid #0d1b2e",
                        borderBottomLeftRadius: "4px",
                      }
                }
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-end gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                style={{ background: "#020c1b" }}
              >
                🤖
              </div>
              <div
                className="px-4 py-3 rounded-2xl flex gap-1"
                style={{
                  background: "#040f1f",
                  border: "1px solid #0d1b2e",
                  borderBottomLeftRadius: "4px",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full animate-bounce"
                    style={{
                      background: "#3b82f6",
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div
          className="p-3 border-t"
          style={{ background: "#020c1b", borderColor: "#0d1b2e" }}
        >
          <div className="flex items-end gap-2">
            <div
              className="flex-1 flex items-center rounded-xl px-3 border"
              style={{ background: "#040f1f", borderColor: "#0d1b2e" }}
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 bg-transparent outline-none text-sm py-2.5 resize-none max-h-24 overflow-y-auto"
                style={{ color: "#ffffff" }}
              />
            </div>
            <button
              onClick={() => sendMessage()}
              disabled={loading || !message.trim()}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition flex-shrink-0 disabled:opacity-30"
              style={{ background: "#1d4ed8", color: "#ffffff" }}
            >
              ➤
            </button>
          </div>
        </div>
      </div>

      {/* ── Right: Description Panel ── */}
      <div
        className="hidden md:flex w-1/2 flex-col justify-between px-10 py-12 border-l"
        style={{ background: "#020c1b", borderColor: "#0d1b2e" }}
      >
        {/* Top: Branding */}
        <div>
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-6"
            style={{ background: "#0d1b2e", border: "1px solid #1e3a5f" }}
          >
            🤖
          </div>
          <h1
            className="text-3xl font-semibold mb-3"
            style={{ color: "#ffffff" }}
          >
            AI Agent
          </h1>
          <p
            className="text-sm leading-relaxed max-w-sm"
            style={{ color: "#aaaaaa" }}
          >
            A smart conversational assistant powered by Cohere's command-a
            model, served through a FastAPI backend and a React frontend.
          </p>
        </div>

        {/* Middle: Features */}
        <div className="space-y-4">
          <p
            className="text-xs font-medium uppercase tracking-widest mb-2"
            style={{ color: "#aaaaaa" }}
          >
            Features
          </p>
          {[
            {
              icon: "⚡",
              title: "Fast responses",
              desc: "Low-latency replies via Cohere API",
            },
            {
              icon: "🧠",
              title: "Context aware",
              desc: "Understands your questions naturally",
            },
            {
              icon: "💻",
              title: "Code friendly",
              desc: "Ask for code snippets in any language",
            },
            {
              icon: "🔒",
              title: "Private",
              desc: "Runs locally on your own machine",
            },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                style={{ background: "#040f1f", border: "1px solid #0d1b2e" }}
              >
                {f.icon}
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: "#ffffff" }}>
                  {f.title}
                </p>
                <p className="text-xs" style={{ color: "#aaaaaa" }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom: Stack */}
        <div>
          <p
            className="text-xs font-medium uppercase tracking-widest mb-3"
            style={{ color: "#aaaaaa" }}
          >
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {["React", "FastAPI", "Cohere", "Python", "Tailwind CSS"].map(
              (t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1 rounded-full"
                  style={{
                    background: "#040f1f",
                    border: "1px solid #0d1b2e",
                    color: "#ffffff",
                  }}
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agent;
