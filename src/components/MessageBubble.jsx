import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MessageBubble({ message, theme, highContrast }) {
  return (
    <div
      className={`message-bubble ${message.role} ${theme} ${highContrast ? "high-contrast" : ""}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.text}</ReactMarkdown>
    </div>
  );
}
