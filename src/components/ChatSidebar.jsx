import { useState } from "react";
import { formatTimestamp } from "../utils/formatTimestamp";

export default function ChatSidebar({
  conversations,
  onConversationSelect,
  onDeleteConversation,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  return (
    <div className="chat-sidebar">
      <h3>Chat History</h3>

      {conversations.map((conversation) => (
        <div key={conversation._id} className="conversation-item">
          <div
            className="conversation-info"
            onClick={() => onConversationSelect(conversation.sessionId)}
          >
            <div className="conversation-title">{conversation.title}</div>

            <div className="conversation-time">
              {formatTimestamp(conversation.updatedAt)}
            </div>
          </div>

          <div className="conversation-menu">
            <button
              className="menu-trigger"
              onClick={() =>
                setOpenMenu(
                  openMenu === conversation.sessionId
                    ? null
                    : conversation.sessionId,
                )
              }
            >
              ⋮
            </button>

            {openMenu === conversation.sessionId && (
              <div className="menu-dropdown">
                <button
                  onClick={() => {
                    onDeleteConversation(conversation.sessionId);
                    setOpenMenu(null);
                  }}
                >
                  Delete Chat
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
