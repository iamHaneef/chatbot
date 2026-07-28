# 🤖 Aile - Mark 1

<p align="center">
  <p align="center">
An AI-powered conversational assistant built with the MERN stack, featuring secure authentication, persistent conversation history, and workflow-driven responses using n8n. The workflow architecture allows the underlying AI provider to be swapped or extended without changing the application code.
</p>
</p>

<p align="center">

![Version](https://img.shields.io/badge/Version-v1.0-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-orange?style=for-the-badge)
![PRs](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge)

</p>

---

🌐 Frontend

[🚀 Live Demo](https://aile-mark-1.netlify.app)

⚙️ Backend API

[🔗 Render API](https://ai-chat-agent-cjg7.onrender.com)

---

# 📖 About The Project

Aile Mark 1 is a production-oriented AI conversation platform designed to simulate the architecture of modern AI assistants.

Instead of focusing only on AI responses, the project emphasizes secure authentication, conversation persistence, scalable backend architecture, and workflow automation through **n8n**.

It demonstrates how modern AI applications can be built using industry-standard technologies including React, Express.js, MongoDB Atlas, JWT authentication, and cloud deployment platforms.

---

# 💡 Why I Built This

Most beginner chatbot projects simply send prompts to an AI API.

This project goes beyond that by implementing:

- Secure authentication
- Persistent user conversations
- Protected backend APIs
- Workflow-driven AI integration
- Production deployment
- Responsive user interface

The goal was to gain practical experience building a scalable full-stack AI application that resembles the architecture of modern AI assistants.

---

## 📑 Table of Contents

- About
- Live Demo
- Features
- Screenshots
- Tech Stack
- Architecture
- API
- Installation
- Environment Variables
- Project Modules
- Design Decisions
- Challenges
- Lessons Learned
- License

---

# ✨ Key Highlights

- 🔐 JWT Authentication & Protected Routes
- 🤖 AI-powered Conversations
- 💬 Persistent Conversation History
- 📂 User-specific Chat Management
- 🎨 Responsive Modern Interface
- 🌙 Dark & High Contrast Themes
- ☁️ Cloud Deployment
- ⚡ MERN Architecture
- 🔄 n8n Workflow Integration

---

# 📸 Application Preview

## 🔑 Login

Authenticate securely using JWT-based authentication.

![Login](src/docs/images/login_page.png)

---

## 📝 Register

Create an account with client-side and server-side validation.

![Register](src/docs/images/register_page.png)

---

## 🤖 AI Chat Workspace

Modern AI chat interface with persistent conversation history.

![Chat](src/docs/images/chat_page.png)

---

# 🚀 Features

## 🤖 AI Conversation

- AI-powered responses using n8n workflows
- Persistent chat history
- Markdown message rendering
- Session-based conversations
- Copy message functionality
- Like / Dislike interactions

---

## 🔐 Authentication & Security

- User Registration
- Secure Login
- Password Hashing (bcrypt)
- JWT Authentication
- Protected Routes
- Authentication Middleware

---

## 💬 Conversation Management

- User-specific conversations
- Automatic conversation titles
- Persistent MongoDB storage
- Conversation history
- Delete conversations
- Session restoration

---

## 🎨 User Experience

- Responsive Layout
- Sidebar Navigation
- Message timestamps
- Dark Theme
- High Contrast Theme
- Persistent Login Session

---

## ☁️ Deployment

- Netlify Frontend
- Render Backend
- MongoDB Atlas Database
- Railway n8n Workflow

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- JavaScript
- React Router
- CSS

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

---

## Authentication

- JWT
- bcrypt

---

## AI Workflow

- n8n

---

## Deployment

- Netlify
- Render
- Railway
- MongoDB Atlas

---

# 🏗️ System Architecture

```text
                ┌────────────────────┐
                │       Browser      │
                └─────────┬──────────┘
                          │
                          ▼
              React + Vite Frontend
                     (Netlify)
                          │
                REST API (Axios)
                          │
                          ▼
                Express.js Backend
                     (Render)
                  ┌───────┴────────┐
                  ▼                ▼
          MongoDB Atlas      n8n Workflow
```

---

# 📂 Project Structure

```text
AILE-MARK-1/

├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── package.json
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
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

# 🔌 API Overview

## Authentication

```
POST /api/auth/register
POST /api/auth/login
```

---

## Conversations

```
GET    /api/conversations
GET    /api/conversation/:sessionId
POST   /api/chat
DELETE /api/conversations/:sessionId
```

---

# ⚙️ Environment Variables

## Backend

```env
PORT=8000

MONGODB_URI=<your_mongodb_connection_string>

JWT_SECRET=<your_jwt_secret>

N8N_WEBHOOK_URL=<your_n8n_webhook_url>
```

---

## Frontend

```env
VITE_API_URL=<your_backend_api_url>
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/iamHaneef/aile-mark-1.git
```

---

## Install Frontend

```bash
npm install
```

---

## Install Backend

```bash
cd backend

npm install
```

---

## Start Development

Frontend

```bash
npm run dev
```

Backend

```bash
cd backend

npm run dev
```

---

# ✅ Project Modules

## Phase 1 — Authentication

- JWT Authentication
- Password Hashing
- Protected Routes
- Login & Registration

---

## Phase 2 — Conversation System

- Conversation Storage
- Persistent History
- Session Management
- Conversation Ownership

---

## Phase 3 — User Interface

- Responsive Design
- Sidebar
- Themes
- Message Actions

---

## Phase 4 — Deployment

- MongoDB Atlas
- Render
- Railway
- Netlify

---

# 💭 Design Decisions

- JWT was selected for stateless authentication.
- MongoDB stores conversations because document databases naturally model chat histories.
- n8n separates AI workflow orchestration from application logic.
- Conversation titles are automatically generated from the first user message to improve usability.

---

# ⚡ Challenges

- Maintaining secure conversation ownership
- Persisting chat sessions across refreshes
- Managing JWT expiration
- Integrating asynchronous AI workflows
- Deploying frontend, backend, database, and workflow services together

---

# 📚 What I Learned

Through this project, I strengthened my understanding of:

- MERN Stack Development
- REST API Design
- JWT Authentication
- MongoDB Schema Design
- Express Middleware
- Cloud Deployment
- AI Workflow Automation
- Full-Stack Application Architecture

---

# 📄 License

This project is intended for learning, portfolio, and educational purposes.

---

# 👨‍💻 Author

**Haneef**

⭐ Star this repository if you found it useful!
