export default function ChatInput({
  input,
  setInput,
  handleKeyPress,
  sendMessage,
  loading,
  theme,
  highContrast,
}) {
  return (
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
        <button onClick={sendMessage} disabled={loading} className="send-btn">
          Send
        </button>
      </div>

      {/* small hint about current mode */}
      <div className="mode-info">
        Mode: <span>{theme === "dark" ? "Dark" : "Light"}</span>
        {highContrast ? " • High Contrast" : ""}
      </div>
    </div>
  );
}
