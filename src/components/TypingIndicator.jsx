import "./TypingIndicator.css";

export default function TypingIndicator() {
  return (
    <div className="message-row bot typing-row">
      <div className="message-avatar bot-avatar" aria-hidden="true">
        ✦
      </div>
      <div className="typing-indicator">
        <div className="typing-dots">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
        <span>Bot is typing...</span>
      </div>
    </div>
  );
}
