import "./Header.css";

export default function Header({
  theme,
  setTheme,
  highContrast,
  setHighContrast,
  onLogout,
  onNewChat,
}) {
  return (
    <header className="chat-header">
      <div className="header-spacer" />

      <div className="header-right">
        <button className="header-btn" onClick={onNewChat}>
          <span className="header-btn-icon" aria-hidden="true">
            +
          </span>
          New Chat
        </button>

        <button className="header-btn" onClick={onLogout}>
          <span className="header-btn-icon" aria-hidden="true">
            ⎋
          </span>
          Logout
        </button>

        <button
          title="Toggle high contrast"
          onClick={() => setHighContrast((s) => !s)}
          className={`header-btn contrast-btn ${highContrast ? "active" : ""}`}
        >
          <span className="header-btn-icon" aria-hidden="true">
            ⚡
          </span>
          Contrast
        </button>

        <button
          title="Toggle dark mode"
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          className="header-btn theme-toggle-btn"
        >
          <span className="header-btn-icon" aria-hidden="true">
            {theme === "dark" ? "🌙" : "☀️"}
          </span>
          {theme === "dark" ? "Dark" : "Light"}
          <span className="header-btn-chevron" aria-hidden="true">
            ▾
          </span>
        </button>
      </div>
    </header>
  );
}
