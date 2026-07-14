import "./ChatWindow.css";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

function getDateLabel(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();

  if (date.toDateString() === now.toDateString()) {
    return "Today";
  }

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return date.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function ChatWindow({
  messages,
  loading,
  theme,
  highContrast,
  chatEndRef,
}) {
  let lastDateLabel = null;

  return (
    <main className="chat-main">
      <div className="conversation">
        {messages.map((msg, idx) => {
          const dateLabel = msg.createdAt
            ? getDateLabel(msg.createdAt)
            : idx === 0
              ? "Today"
              : null;
          const showDateSeparator =
            dateLabel && dateLabel !== lastDateLabel;
          if (showDateSeparator) {
            lastDateLabel = dateLabel;
          }

          return (
            <div key={idx}>
              {showDateSeparator && (
                <div className="date-separator">
                  <span>{dateLabel}</span>
                </div>
              )}
              <div className={`message-row ${msg.role}`}>
                {msg.role === "bot" && (
                  <div className="message-avatar bot-avatar" aria-hidden="true">
                    ✦
                  </div>
                )}
                <MessageBubble
                  message={msg}
                  theme={theme}
                  highContrast={highContrast}
                />
              </div>
            </div>
          );
        })}

        {loading && <TypingIndicator />}

        <div ref={chatEndRef} />
      </div>
    </main>
  );
}
