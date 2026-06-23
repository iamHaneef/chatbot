export default function Header({
  theme,
  setTheme,
  highContrast,
  setHighContrast,
  username,
  onLogout,
}) {
  return (
    <header className="chat-header">
      <div className="header-left">
        <div className="title">AI ASSISTANT</div>
        <div className="title">{username}</div>
        {/* <div className="subtitle">Session: {sessionId.slice(0, 8)}...</div> */}
      </div>

      {/* Theme controls */}
      <div className="header-right">
        {/* High contrast toggle */}
        <button
          className={`contrast-btn ${highContrast ? "active" : ""}`}
          onClick={onLogout}
        >
          Logout
        </button>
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
  );
}
