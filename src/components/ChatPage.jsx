import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

import { getSessionId, createNewSession } from "../utils/session";

import {
  sendChatMessage,
  loadConversation,
  loadConversations,
  deleteConversation,
} from "../services/chatService";

import Header from "./Header";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";
import ChatSidebar from "./ChatSidebar";

// persistent theme keys  `
const THEME_KEY = "ui_theme"; // 'light' or 'dark'
const CONTRAST_KEY = "ui_high_contrast"; // 'true' or 'false'

export default function ChatPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const username = location.state?.username || localStorage.getItem("username");
  const email = location.state?.email || localStorage.getItem("email");

  //console.log(location.state);
  const initialMessages = [
    {
      role: "bot",
      text: "👋 **Hello!** I am your *n8n chatbot*.\n\nLet's get started! Type your question below. 🚀",
    },
  ];
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  //this state is set for list all the history of all chats belongs to one user
  const [conversations, setConversations] = useState([]);
  const chatEndRef = useRef(null);

  //To check the token for auth
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  //when user logout from the chat
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    navigate("/");
  };

  //when new user enter the chat
  const handleNewChat = () => {
    const newSessionId = createNewSession();

    setSessionId(newSessionId);
    setMessages(initialMessages);
  };

  //  Get a unique chat session id for chat sidebar click
  const handleConversationSelect = (sessionId) => {
    setSessionId(sessionId);
  };

  const handleDeleteConversation = async (deletedSessionId) => {
    try {
      await deleteConversation(deletedSessionId);

      await fetchConversations();

      if (deletedSessionId === sessionId) {
        handleNewChat();
      }
    } catch (error) {
      console.error("Failed to delete conversation:", error);
    }
  };

  // Active conversation session
  const [sessionId, setSessionId] = useState(() => getSessionId());

  // theme state (light | dark)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(THEME_KEY) || "light";
  });

  // high contrast state (boolean)
  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem(CONTRAST_KEY) === "true";
  });

  useEffect(() => {
    // apply or remove 'dark' class on root html/body wrapper
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(CONTRAST_KEY, highContrast ? "true" : "false");
  }, [highContrast]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    try {
      const data = await sendChatMessage(sessionId, input);
      const botReply = data.output || "🤖 (No reply from n8n)";

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: botReply,
        },
      ]);
      await fetchConversation();
      await fetchConversations();
    } catch (error) {
      console.error("Fetch Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "❌ Unable to connect to the n8n server. Please check your workflow.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  console.log(conversations);

  // this effect is for Load the messages of ONE or current conversation
  const fetchConversation = async () => {
    try {
      const data = await loadConversation(sessionId);

      if (data.messages.length > 0) {
        setMessages(data.messages);
      } else {
        setMessages(initialMessages);
      }
    } catch (error) {
      console.error("Failed to load conversation:", error);
    }
  };

  useEffect(() => {
    fetchConversation();
  }, [sessionId]);

  const fetchConversations = async () => {
    try {
      const data = await loadConversations();

      setConversations(data.conversations);
    } catch (error) {
      console.error("Failed to load conversations:", error);
    }
  };

  //Load the All conversation list from the backend
  useEffect(() => {
    fetchConversations();
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className={`app ${theme} ${highContrast ? "high-contrast" : ""}`}>
      <ChatSidebar
        conversations={conversations}
        sessionId={sessionId}
        username={username}
        email={email}
        onConversationSelect={handleConversationSelect}
        onDeleteConversation={handleDeleteConversation}
        onNewChat={handleNewChat}
        onLogout={handleLogout}
      />

      <div className="chat-area">
        <Header
          theme={theme}
          setTheme={setTheme}
          highContrast={highContrast}
          setHighContrast={setHighContrast}
          onLogout={handleLogout}
          onNewChat={handleNewChat}
        />

        <ChatWindow
          messages={messages}
          loading={loading}
          theme={theme}
          highContrast={highContrast}
          chatEndRef={chatEndRef}
        />

        <ChatInput
          input={input}
          setInput={setInput}
          handleKeyPress={handleKeyPress}
          sendMessage={sendMessage}
          loading={loading}
          theme={theme}
          highContrast={highContrast}
        />
      </div>
    </div>
  );
}
