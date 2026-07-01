# Frontend Project Architecture

## Folder Structure

```text
/
├── backend/                  # Backend Node.js/Express server (out of scope for frontend audit)
├── public/                   # Static public assets
├── src/                      # Source code for the frontend React application
│   ├── assets/               # Image, fonts, or other static assets
│   ├── components/           # React UI components
│   ├── services/             # API services and external communication logic
│   ├── utils/                # Utility functions and helpers
│   ├── App.css               # Main application stylesheet
│   ├── App.jsx               # Application routing and root component
│   ├── index.css             # Base stylesheet, includes Tailwind directives
│   └── main.jsx              # React application entry point
├── .env                      # Environment variables
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML entry point
├── package.json              # Project dependencies and scripts
├── postcss.config.js         # PostCSS configuration for Tailwind
├── tailwind.config.js        # Tailwind CSS configuration
└── vite.config.js            # Vite bundler configuration
```

## Purpose of Folders

*   **`src/assets/`**: Meant for static files like images or icons imported into components.
*   **`src/components/`**: Houses all isolated, functional React components (pages and UI elements) to keep the UI modular.
*   **`src/services/`**: Abstracts all API calls (`fetch`, `axios`) away from the UI components. Contains logic to communicate with the backend/n8n webhook.
*   **`src/utils/`**: Contains helper functions that don't depend on React, such as session/UUID generation.

## Purpose of Key Files

*   **`main.jsx`**: Bootstraps the React app by rendering the `<App />` component into the DOM and importing base CSS (`index.css`).
*   **`App.jsx`**: Serves as the main routing layer using `react-router-dom`, mapping paths (`/`, `/register`, `/chat`) to their respective page components.
*   **`App.css`**: The core stylesheet for the Chat application containing styles for layout, themes, and UI elements.
*   **`index.css`**: Defines global resets and loads Tailwind CSS layers (base, components, utilities).
*   **`chatService.js`**: Service functions for handling chat messages, conversation history, and deletions.
*   **`session.js`**: Helper methods for managing chat session IDs in `localStorage`.

## Component Hierarchy

```text
App (Router)
 ├── Route "/" -> Login
 ├── Route "/register" -> Register
 └── Route "/chat" -> ChatPage
      ├── Header
      ├── ChatSidebar
      ├── ChatWindow
      │    ├── MessageBubble (n instances)
      │    └── TypingIndicator (conditionally rendered)
      └── ChatInput
```

## Import Relationships

*   **`App.jsx`** imports `Login`, `Register`, and `ChatPage`.
*   **`ChatPage.jsx`** imports `Header`, `ChatWindow`, `ChatInput`, `ChatSidebar`, `chatService`, and `session`.
*   **`ChatWindow.jsx`** imports `MessageBubble` and `TypingIndicator`.
*   **`MessageBubble.jsx`** imports `react-markdown` and `remark-gfm` for Markdown rendering.
*   **Auth Components (`Login.jsx`, `Register.jsx`)** import `axios` for direct API calls.
*   **Services (`chatService.js`)** manage their own REST calls using the `fetch` API.

## Overall Application Architecture

The application is a Single Page Application (SPA) built with React and bundled using Vite. It relies on standard component-based state management (using `useState` and `useEffect` hooks) without external state libraries like Redux or Zustand. The application manages session IDs, user authentication tokens, and theme preferences directly in the browser's `localStorage`. Routing is handled client-side by `react-router-dom`. API calls are split between direct `axios` usage in the authentication views and a separated `services/` layer for chat functionality.

## React Rendering Flow

1.  **Initialization:** `main.jsx` mounts the app to the `#root` element.
2.  **Routing:** `App.jsx` evaluates the URL and renders the corresponding Route.
3.  **Authentication/Redirects:** The `Login` and `Register` pages handle credential submission and store JWT tokens in `localStorage`. `ChatPage` has an effect that checks for this token and redirects unauthenticated users back to `/`.
4.  **Chat Data Fetching:** When `ChatPage` mounts, it initializes session/theme states from `localStorage` and triggers `useEffect` hooks to load the user's historical conversations list and the active conversation data.
5.  **User Interaction:** Users type messages in `ChatInput`. The parent `ChatPage` handles state changes, appending temporary user messages to the UI, setting a loading state (which triggers `TypingIndicator` in `ChatWindow`), and awaiting the API response.
6.  **Response Render:** Once `chatService` returns a bot reply, `ChatPage` updates its messages state, causing `ChatWindow` to re-render. A `useEffect` tied to `chatEndRef` ensures the view scrolls to the latest message automatically.
