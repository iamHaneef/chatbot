import "./MessageBubble.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatTimestamp } from "../utils/formatTimestamp";
import { useState } from "react";
import { FiCopy, FiThumbsUp, FiThumbsDown, FiCheck } from "react-icons/fi";

export default function MessageBubble({ message, theme, highContrast }) {
  const [copied, setCopied] = useState(false);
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

  const handleFeedback = () => {
    setFeedbackMessage("✓ Thanks for your feedback!");
    setTimeout(() => {
      setFeedbackMessage("");
    }, 1500);
  };

  return (
    <div className="message-content">
      {/* message bubble */}
      <div
        className={`message-bubble ${message.role} ${theme} ${
          highContrast ? "high-contrast" : ""
        }`}
      >
        <div className="message-body" >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.text}
          </ReactMarkdown>
        </div>
      </div>
      <div className="message-footer">
        {message.role === "user" && message.createdAt && (
          <div className="message-time message-time-inline">
            {formatTimestamp(message.createdAt)}
          </div>
        )}

        <div className="message-actions">
          <button
            className="action-btn"
            onClick={handleCopy}
            aria-label="Copy message"
            title="Copy"
          >
            {copied ? <FiCheck /> : <FiCopy />}
          </button>

          {message.role === "bot" && (
            <>
              <button
                className="action-btn"
                onClick={handleFeedback}
                aria-label="Like response"
                title="Good response"
              >
                <FiThumbsUp />
              </button>

              <button
                className="action-btn"
                onClick={handleFeedback}
                aria-label="Dislike response"
                title="Bad response"
              >
                <FiThumbsDown />
              </button>
            </>
          )}
        </div>
      </div>

      {/* {message.role === "bot" && message.createdAt && (
        <div className="message-time">
          {formatTimestamp(message.createdAt)}
        </div>
      )} */}

      {feedbackMessage && (
        <div className="feedback-message">{feedbackMessage}</div>
      )}
    </div>
  );
}
