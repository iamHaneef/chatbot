export default function ChatSidebar({ conversations, onConversationSelect }) {
  return (
    <div className="chat-sidebar">
      <h3>Chat History</h3>

      {conversations.map((conversation) => (
        // css still not written for this
        <div
          key={conversation._id}
          className="conversation-item"
          onClick={() => onConversationSelect(conversation.sessionId)}
        >
          {conversation.title}
        </div>
      ))}
    </div>
  );
}
