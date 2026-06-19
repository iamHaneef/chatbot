import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./App.css";

// ✅ Get webhook URL from .env (or hardcode for local testing)
const WEBHOOK_URL = "http://localhost:5678/webhook/n8n";

// ✅ Generate & persist session ID
const getSessionId = () => {
  const existingId = localStorage.getItem("chat_session_id");
  if (existingId) return existingId;
  const newId = crypto?.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
  localStorage.setItem("chat_session_id", newId);
  return newId;
};

// persistent theme keys
const THEME_KEY = "ui_theme"; // 'light' or 'dark'
const CONTRAST_KEY = "ui_high_contrast"; // 'true' or 'false'

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "👋 **Hello!** I am your *n8n chatbot*.\n\nLet's get started! Type your question below. 🚀",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // session id
  const sessionId = getSessionId();

  // theme state (light | dark)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(THEME_KEY) || "light";
  });

  // high contrast state (boolean)
  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem(CONTRAST_KEY) === "true";
  });

  useEffect(() => {
    // apply or remove 'dark' class on root html/body wrapper
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(CONTRAST_KEY, highContrast ? "true" : "false");
  }, [highContrast]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          message: input,
        }),
      });

      console.log("Status:", response.status);
      console.log("OK:", response.ok);

      const data = await response.json();

      const botReply = data.output || "🤖 (No reply from n8n)";

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: botReply,
        },
      ]);
    } catch (error) {
      console.error("Fetch Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "❌ Unable to connect to the n8n server. Please check your workflow.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className={`app ${theme} ${highContrast ? "high-contrast" : ""}`}>
      {/* Header */}
      <header className="chat-header">
        <div className="header-left">
          <div className="title">🤖 n8n Chatbot</div>
          <div className="subtitle">
            Session: {sessionId.slice(0, 8)}...
          </div>
        </div>

        {/* Theme controls */}
        <div className="header-right">
          {/* High contrast toggle */}
          <button
            title="Toggle high contrast"
            onClick={() => setHighContrast((s) => !s)}
            className={`contrast-btn ${highContrast ? "active" : ""}`}
          >
            {highContrast ? "⚡ Contrast" : "⚡"}
          </button>

          {/* Theme toggle */}
          <button
            title="Toggle dark mode"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            className="theme-btn"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </header>

      {/* Chat Section */}
      <main className="chat-main">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message-row ${msg.role}`}>
            <div
              className={`message-bubble ${msg.role} ${theme} ${highContrast ? "high-contrast" : ""}`}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {msg.text}
              </ReactMarkdown>
            </div>
          </div>
        ))}

        {loading && (
          <div className="typing-indicator">
            <div className="typing-dots">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
            <span>Bot is typing...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </main>

      {/* Input Section */}
      <div className="input-section">
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            className="chat-input"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="send-btn"
          >
            Send
          </button>
        </div>

        {/* small hint about current mode */}
        <div className="mode-info">
          Mode:{" "}
          <span>{theme === "dark" ? "Dark" : "Light"}</span>
          {highContrast ? " • High Contrast" : ""}
        </div>
      </div>
    </div>
  );
}
