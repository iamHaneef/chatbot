# 🤖 Aile - Mark 1

<p align="center">
  <b>An AI-powered conversational assistant built with the MERN stack, featuring secure authentication, persistent conversation history, and workflow-driven responses using n8n.</b>
</p>

<p align="center">

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

</p>

<p align="center">

![JWT](https://img.shields.io/badge/JWT-Security-black?style=for-the-badge&logo=jsonwebtokens)
![n8n](https://img.shields.io/badge/n8n-Workflow-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)
![Render](https://img.shields.io/badge/Render-Backend-46E3B7?style=for-the-badge&logo=render&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-Frontend-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Railway](https://img.shields.io/badge/Railway-Workflow-0B0D0E?style=for-the-badge&logo=railway&logoColor=white)

</p>



---

# 🚀 Live Demo

🌐 **Frontend**

https://aile-mark-1.netlify.app/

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
                Users
                   │
                   ▼
        React + Vite (Netlify)
                   │
                   ▼
        Express.js API (Render)
            │               │
            │               │
            ▼               ▼
     MongoDB Atlas      n8n Workflow
```

---

# 📂 Project Structure

```text
CHATBOT/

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

MONGODB_URI=mongodb+srv://muhamadhaneefofficial_db_user:g0RBrIlZTMh3GdlY@cluster0.muuawuf.mongodb.net/chatbot?retryWrites=true&w=majority&appName=Cluster0

N8N_WEBHOOK_URL=https://primary-production-b07c4.up.railway.app/webhook/n8n
```

---

## Frontend

```env
VITE_API_URL=https://ai-chat-agent-cjg7.onrender.com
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

If you found this project helpful or interesting, consider giving it a ⭐ to support the project.
