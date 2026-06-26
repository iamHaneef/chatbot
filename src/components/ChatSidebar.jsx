export default function ChatSidebar({
  conversations,
  onConversationSelect,
  onDeleteConversation,
}) {
  return (
    <div className="chat-sidebar">
      <h3>Chat History</h3>

      {conversations.map((conversation) => (
        <div key={conversation._id} className="conversation-item">
          <span onClick={() => onConversationSelect(conversation.sessionId)}>
            {conversation.title}
          </span>

          <button onClick={() => onDeleteConversation(conversation.sessionId)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
