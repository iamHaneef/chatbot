# AI Conversation Platform

## 📌 Overview

A full-stack conversational AI platform built with React, Express.js, MongoDB, and n8n.

The project combines secure authentication, persistent conversation management, workflow automation, and AI-powered conversations into a modern chatbot platform. Development follows an incremental, production-oriented approach with emphasis on scalability, maintainability, security, and clean architecture.

---

## 🚀 Current Features

### 🤖 Conversational AI

- Interactive AI chat interface
- AI responses powered by n8n workflows
- Session-based conversations
- Persistent conversation history
- Automatic conversation title generation
- Message timestamps
- Copy message functionality
- AI feedback actions (👍 / 👎)

---

### 🔐 Authentication

- User Registration
- User Login
- Username validation
- Email validation
- Password validation
- Confirm password validation
- Duplicate account prevention
- bcrypt password hashing
- bcrypt password verification
- JWT token generation
- JWT authentication
- JWT verification middleware
- Protected routes
- Secure logout

---

### 💬 Conversation Management

- User-specific conversations
- Conversation ownership
- MongoDB conversation storage
- Persistent chat history
- Restore conversations after refresh
- New chat creation
- Dynamic conversation titles
- Delete active conversations
- Delete inactive conversations
- Sidebar conversation list
- Sidebar timestamps

---

### 👤 User Experience

- Username display
- User email display
- Dark mode
- High contrast mode
- Three-dot conversation menu
- Responsive Version 1 layout
- Copy user messages
- Copy AI responses
- AI feedback buttons
- Message timestamps
- Persistent user session

---

### 🔄 Workflow Automation

- n8n webhook integration
- AI workflow communication
- Extensible automation architecture

---

## 🚧 In Development

### Phase 4 — Chat UI Redesign

- Premium chat interface
- Modern sidebar
- Improved message bubbles
- Production-level responsive design
- UI polish using Cursor AI

### Future Features

- Conversation search
- Attachments
- Image upload
- PDF upload
- Voice messages
- Audio support
- Camera integration
- AI memory
- Web search
- Prompt library
- AI agents
- Account settings
- Profile management

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- bcrypt
- JSON Web Token (JWT)

### Automation

- n8n

---

## 📂 Project Structure

```text
CHATBOT/
├── backend/
│   ├── models/
│   │   ├── Conversation.js
│   │   └── User.js
│   └── app.js
│
├── src/
│   ├── components/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── README.md
```

---

## 🎯 Learning Objectives

- Full-stack application development
- Secure authentication and authorization
- JWT-based security
- Password hashing with bcrypt
- MongoDB data modeling
- REST API development
- Conversation persistence
- React component architecture
- Workflow automation with n8n
- AI chatbot architecture

---

# 📈 Development Roadmap

## ✅ Phase 1 — Authentication & Core Foundation

- [x] User Registration
- [x] User Login
- [x] Username Validation
- [x] Email Validation
- [x] Password Validation
- [x] Confirm Password Validation
- [x] Duplicate Account Prevention
- [x] bcrypt Password Hashing
- [x] bcrypt Password Verification
- [x] JWT Token Generation
- [x] JWT Authentication
- [x] JWT Verification Middleware
- [x] Protected Routes
- [x] Logout

---

## ✅ Phase 2 — Real Chat System

- [x] Conversation Schema
- [x] Conversation Ownership
- [x] New Chat
- [x] Store User Messages
- [x] Store AI Responses
- [x] Load Messages
- [x] Restore After Refresh
- [x] Chat History
- [x] Dynamic Conversation Titles
- [x] Sidebar Conversation List
- [x] Delete Active Conversation
- [x] Delete Inactive Conversation

---

## ✅ Phase 3 — Authentication UI

- [x] Version 1 Login UI
- [x] Version 1 Register UI

---

## ✅ Phase 3.5 — Chat Enhancements

- [x] Sidebar timestamps
- [x] User email in header
- [x] Three-dot conversation menu
- [x] User message timestamps
- [x] AI message timestamps
- [x] Copy user messages
- [x] Copy AI responses
- [x] AI feedback buttons (👍 / 👎)

---

## 🚧 Phase 4 — Chat UI Redesign

- [ ] Premium chat interface
- [ ] Modern sidebar redesign
- [ ] Improved message bubbles
- [ ] Enhanced typography
- [ ] Responsive layout improvements
- [ ] Cursor AI UI polish

---

## 🚀 Deployment

- [ ] Frontend deployment
- [ ] Backend deployment
- [ ] MongoDB production database
- [ ] Live AI chatbot