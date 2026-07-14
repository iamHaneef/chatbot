import "./ChatInput.css";

export default function ChatInput({
  input,
  setInput,
  handleKeyPress,
  sendMessage,
  loading,
}) {
  return (
    <div className="input-section">
      <div className="composer">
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
          <span className="send-btn-icon" aria-hidden="true">
            ➤
          </span>
          Send
        </button>
      </div>
    </div>
  );
}
