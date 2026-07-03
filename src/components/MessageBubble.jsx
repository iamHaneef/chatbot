import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatTimestamp } from "../utils/formatTimestamp";
import { useState } from "react";

export default function MessageBubble({ message, theme, highContrast }) {
  const [copied, setCopied] = useState(false);

  //for copy button
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  //for feedback button
  const handleFeedback = () => {
    setFeedbackMessage("✓ Thanks for your feedback!");

    setTimeout(() => {
      setFeedbackMessage("");
    }, 1500);
  };  
  return (
    <div
      className={`message-bubble ${message.role} ${
        theme
      } ${highContrast ? "high-contrast" : ""}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.text}</ReactMarkdown>
      <div className="message-actions">
        <button onClick={handleCopy}>{copied ? "✓ Copied" : "📋 Copy"}</button>

        {message.role === "bot" && (
          <>
            <button onClick={handleFeedback}>👍</button>
            <button onClick={handleFeedback}>👎</button>
          </>
        )}
      </div>

      {feedbackMessage && (
        <div className="feedback-message">{feedbackMessage}</div>
      )}

      {message.createdAt && (
        <div className="message-time">{formatTimestamp(message.createdAt)}</div>
      )}
    </div>
  );
}
