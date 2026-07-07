# AI Assistant - Hosting Details

> **Project:** AI Assistant Version 1
> **Status:** Production
> **Repository:** Private

---

# 🌐 Production Services

## 1. Frontend (Netlify)

**Provider:** Netlify

**Production URL**

https://ai-assistant-version1.netlify.app/

Website URL : https://app.netlify.com/teams/iamhaneef/projects

**Purpose**

- React Application
- User Interface
- Authentication UI
- Chat UI

**Environment Variable**

```env
VITE_API_URL=https://ai-chat-agent-cjg7.onrender.com
```

---

## 2. Backend (Render)

**Provider:** Render

**Production URL**

https://ai-chat-agent-cjg7.onrender.com

Website URL : https://dashboard.render.com/web/srv-d95pptb4g1os73a3jo3g

**Purpose**

- Node.js + Express
- JWT Authentication
- API
- MongoDB Connection
- Calls n8n Webhook

**Environment Variables**

```env
MONGODB_URL=<MongoDB Atlas Connection String>

JWT_SECRET=<JWT Secret>

N8N_WEBHOOK_URL=https://primary-production-b07c4.up.railway.app/webhook/n8n
```

---

## 3. Database (MongoDB Atlas)

**Provider:** MongoDB Atlas

**Connection String**

```text
mongodb+srv://muhamadhaneefofficial_db_user:g0RBrIlZTMh3GdlY@cluster0.muuawuf.mongodb.net/chatbot?retryWrites=true&w=majority&appName=Cluster0
```

Website URL : https://cloud.mongodb.com/v2/66ae6317452b1d622c875762#/overview

**Purpose**

- Users
- Conversations
- Chat History

---

## 4. AI Workflow (Railway)

**Provider:** Railway

**Base URL**

https://primary-production-b07c4.up.railway.app

**Webhook URL**

https://primary-production-b07c4.up.railway.app/home/workflows

**Purpose**

- n8n Workflow
- AI Agent
- Gemini
- Memory
- Webhook Response

---

# 📦 Deployment Order

Always deploy in this order for a new project.

1. MongoDB Atlas
2. Railway (n8n)
3. Render (Backend)
4. Netlify (Frontend)

---

# 🔄 Update Checklist

## Only React Changed

Deploy:

- Netlify

---

## Backend Changed

Deploy:

- Render

---

## n8n Workflow Changed

Publish Workflow inside n8n

No Railway redeploy required.

---

## MongoDB Schema Changed

Nothing to deploy.

MongoDB Atlas automatically stores new fields.

---

## React + Backend Changed

Deploy:

1. Render
2. Netlify

---

## React + Backend + n8n Changed

1. Publish n8n Workflow
2. Deploy Render
3. Deploy Netlify

---

# 🔗 Request Flow

```
User

↓

Netlify (React)

↓

Render (Node API)

↓

MongoDB Atlas
        │
        └─────────────┐
                      │
                      ▼
              Railway (n8n)

                      ▼

                Google Gemini

                      ▼

                Railway (n8n)

                      ▼

                  Render API

                      ▼

                 Netlify (UI)

                      ▼

                    User
```

---

# ⚙️ Local Development

Frontend

```bash
npm run dev
```

Backend

```bash
npm run server
```

n8n

```bash
docker start n8n
```

or

```bash
docker compose up -d
```

---

# ✅ Production Status

- Frontend → Netlify
- Backend → Render
- Database → MongoDB Atlas
- AI Workflow → Railway
- Authentication → JWT
- AI Model → Google Gemini
- Chat History → MongoDB
- Version → v1.0.0