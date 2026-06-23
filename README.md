# AI Conversation Platform

## 📌 Overview

A full-stack conversational AI platform built with React, Express, MongoDB, and n8n.

The project combines modern frontend development, secure user authentication, workflow automation, and AI-powered conversations to create an extensible chatbot platform.

The application is being developed incrementally with a strong focus on scalability, maintainability, security, and real-world software engineering practices.

---

## 🚀 Current Features

### 🤖 Conversational AI

- Interactive chat interface
- AI-powered responses through n8n workflows
- Session-based conversation handling
- Real-time chatbot interaction

### 🔐 Authentication System

- User Registration
- User Login
- Username-based identity
- Email validation
- Password validation
- Duplicate account prevention
- bcrypt password hashing
- bcrypt password verification
- JWT token generation
- JWT token storage
- Protected chat route
- Secure logout functionality

### 👤 User Experience

- Responsive chat interface
- Dark mode support
- High contrast accessibility mode
- Persistent user session
- Username display in chat header

### 🔄 Workflow Automation

- n8n workflow integration
- Webhook-based AI communication
- Extensible automation architecture

---

## 🚧 In Development

### Authentication Enhancements

- JWT verification middleware
- Backend route protection
- Token validation

### Chat Features

- User-specific chat history
- Persistent conversations
- Conversation management
- Chat sidebar

### Account Features

- User settings
- Account management
- Profile management

### AI Enhancements

- Memory-aware conversations
- Context retention
- Custom AI agents
- Knowledge base integration

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Axios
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

```bash
frontend/
├── src/
│   ├── components/
│   ├── services/
│   ├── utils/
│   └── App.jsx

backend/
├── app.js
├── mongo.js
└── package.json
```

---

## 🎯 Learning Objectives

- Full-stack application development
- Authentication and authorization
- JWT-based security
- Password hashing with bcrypt
- MongoDB data modeling
- REST API development
- Workflow automation with n8n
- Conversational AI architecture

---

## 📈 Development Roadmap

### Phase 1 — Authentication & Core Chat

- [x] User Registration
- [x] User Login
- [x] Username Integration
- [x] bcrypt Password Hashing
- [x] JWT Token Generation
- [x] Protected Frontend Routes
- [x] Logout Functionality
- [ ] JWT Verification Middleware

### Phase 2 — User-Centric Features

- [ ] Chat History
- [ ] Conversation Persistence
- [ ] Sidebar Navigation
- [ ] Settings Page
- [ ] Account Management

### Phase 3 — AI Platform Expansion

- [ ] Memory System
- [ ] Multi-Conversation Support
- [ ] Custom AI Agents
- [ ] Knowledge Base Integration

---

## 🚧 Project Status

Active Development

Current Milestone:

Authentication System (Phase 1) — ~90% Complete

Next Target:

JWT Verification Middleware (Backend Authentication Validation)
