import { useState } from "react";
import "./ChatSidebar.css";
import { formatTimestamp } from "../utils/formatTimestamp";

export default function ChatSidebar({
  conversations,
  sessionId,
  username,
  email,
  onConversationSelect,
  onDeleteConversation,
  onNewChat,
  onLogout,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const avatarLetter = (username || "U").charAt(0).toUpperCase();

  return (
    <aside className="chat-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="sidebar-logo" aria-hidden="true">
            ✦
          </span>
          <span className="sidebar-product-name">AI Assistant</span>
        </div>
      </div>

      <button className="sidebar-new-chat-btn" onClick={onNewChat}>
        <span className="sidebar-new-chat-icon" aria-hidden="true" >
          +
        </span>
        New Chat
      </button>

      <div className="sidebar-history">
        <div className="sidebar-history-label">
          <span>Chat History</span>
        </div>

        <div className="sidebar-history-list">
          {conversations.map((conversation) => {
            const isActive = conversation.sessionId === sessionId;

            return (
              <div
                key={conversation._id}
                className={`conversation-item ${isActive ? "active" : ""}`}
              >
                <div
                  className="conversation-info"
                  onClick={() => onConversationSelect(conversation.sessionId)}
                >
                  <span className="conversation-icon" aria-hidden="true">
                    💬
                  </span>
                  <div className="conversation-details">
                    <div className="conversation-title">
                      {conversation.title}
                    </div>
                    <div className="conversation-time">
                      {formatTimestamp(conversation.updatedAt)}
                    </div>
                  </div>
                </div>

                <div className="conversation-menu">
                  <button
                    className="menu-trigger"
                    aria-label="Conversation options"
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
            );
          })}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-profile">
          <div className="profile-avatar">
            <span>{avatarLetter}</span>
            <span className="profile-status" aria-hidden="true" />
          </div>
          <div className="profile-info">
            <div className="profile-username">{username || "User"}</div>
            <div className="profile-email">{email || ""}</div>
          </div>
        </div>

        <button className="sidebar-logout-btn" onClick={onLogout}>
          <span className="sidebar-logout-icon" aria-hidden="true">
            ⎋
          </span>
          Logout
        </button>
      </div>
    </aside>
  );
}
