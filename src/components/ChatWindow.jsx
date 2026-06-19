import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow({
  messages,
  loading,
  theme,
  highContrast,
  chatEndRef,
}) {
  return (
    <main className="chat-main">
      {messages.map((msg, idx) => (
        <div key={idx} className={`message-row ${msg.role}`}>
          <MessageBubble
            message={msg}
            theme={theme}
            highContrast={highContrast}
          />
        </div>
      ))}

      {loading && <TypingIndicator />}

      <div ref={chatEndRef} />
    </main>
  );
}
