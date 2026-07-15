# Intelligent Assistant Platform

🚀 **Version 1.0.0**

A full-stack AI conversation platform built with **React**, **Express.js**, **MongoDB Atlas**, and **n8n**.

The application provides secure user authentication, persistent conversation management, AI-powered responses, and a modern chat experience through a production-ready MERN architecture.

---

## 🌐 Live Demo

🔗 **Live Application**

https://ai-assistant-version1.netlify.app/

---
## 📸 Application Preview

### 🔑 Secure Login

Authenticate users securely using JWT-based authentication.


![Login Page](src/docs/images/login_page.png)

---

### ✨ Create Account

Create a new AI Assistant account with built-in validation.

![Register Page](src/docs/images/register_page.png)

---

### 🤖 AI Conversation Workspace

Modern AI chat interface with persistent conversations and real-time responses.

![Chat Interface](src/docs/images/chat_page.png)

---

## 🚀 Features

### 🤖 AI Conversation

- AI-powered conversations using n8n workflows
- Session-based conversations
- Persistent chat history
- Markdown message rendering
- Message actions (Copy, Like, Dislike)

### 🔐 Authentication

- Secure User Registration & Login
- JWT Authentication
- Password Hashing with bcrypt
- Protected Routes

### 💬 Conversation Management

- User-specific conversations
- Persistent MongoDB storage
- Dynamic conversation titles
- Conversation history management
- Conversation deletion

### 🎨 User Experience

- Responsive chat interface
- Dark & High Contrast themes
- Conversation sidebar
- Message timestamps
- Persistent user session

### ☁️ Production Deployment

- MongoDB Atlas
- Render Backend
- Netlify Frontend
- Railway n8n Workflow

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- React Router
- JavaScript
- CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication

- JSON Web Token (JWT)
- bcrypt

## AI Workflow

- n8n

## Deployment

- Netlify
- Render
- MongoDB Atlas
- Railway

---

# 🏗️ Architecture

```text
Users
   │
   ▼
React + Vite (Netlify)
   │
   ▼
Express.js API (Render)
   │
   ├───────────────► MongoDB Atlas
   │
   └───────────────► n8n (Railway)
```

---

# 📂 Project Structure

```text
CHATBOT/
├── backend/
│   ├── models/
│   ├── app.js
│   └── package.json
│
├── src/
│   ├── components/
│   ├── services/
│   ├── utils/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── README.md
```

---

# ✅ Implemented Modules

## ✅ Phase 1 — Authentication & Security

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- User Registration & Login
- Authentication Middleware

---

## ✅ Phase 2 — AI Conversation System

- Session-Based Conversations
- Persistent Chat History
- User Conversation Ownership
- Dynamic Conversation Management
- Conversation CRUD Operations

---

## ✅ Phase 3 — Frontend Experience

- Responsive Authentication UI
- Modern AI Chat Interface
- Dark & High Contrast Themes
- Message Actions
- Conversation Sidebar

---

## ✅ Phase 4 — Production Deployment

- MongoDB Atlas Integration
- n8n Workflow Deployment
- Backend Deployment (Render)
- Frontend Deployment (Netlify)
- Live Production Release

---

# 🚀 Future Enhancements

- Conversation Search
- Conversation Rename
- File & Image Upload
- Voice Messages
- AI Memory
- Web Search Integration
- Multi-Agent Support
- Prompt Library

---

# 📄 License

This project is developed for learning, portfolio, and educational purposes.

---

Built as a production-oriented MERN application to demonstrate full-stack development, secure authentication, AI workflow integration, and modern UI architecture.
