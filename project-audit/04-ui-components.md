# UI Components Audit

## Header
*   **Location:** `src/components/Header.jsx`
*   **Current Responsibility:** Acts as the primary application top navigation bar. It displays the application branding ("AI ASSISTANT"), the currently authenticated username, and houses global actions including "New Chat", "Logout", and toggles for Theme / Contrast.

## Sidebar (Chat History)
*   **Location:** `src/components/ChatSidebar.jsx`
*   **Current Responsibility:** Provides a navigational menu for historical chat sessions. It maps over an array of stored conversations and renders titles that users can click to load a past session. It also includes a "Delete" action button per conversation to manage history.

## Chat Window (Main Feed)
*   **Location:** `src/components/ChatWindow.jsx`
*   **Current Responsibility:** A scrollable container that renders the entire message thread in chronological order. It maps state to UI, delegating individual message rendering to child components. It also manages automatic scrolling to the most recent message via a React `useRef`.

## Chat Input
*   **Location:** `src/components/ChatInput.jsx`
*   **Current Responsibility:** Captures user text input. Provides an input field, listens for the "Enter" keypress, handles two-way data binding with React state, and includes a "Send" button that is disabled while the bot is processing a response. It also provides a micro-copy footer displaying the current accessibility/theme mode.

## Message Bubble
*   **Location:** `src/components/MessageBubble.jsx`
*   **Current Responsibility:** Renders individual message text content. Distinguishes visually between "user" messages and "bot" replies by relying on injected CSS classes. Critically, it parses raw strings into styled HTML elements (like links, bold text, or code blocks) using the `react-markdown` library.

## Login Form
*   **Location:** `src/components/Login.jsx`
*   **Current Responsibility:** Manages user authentication. It captures email and password, executes an `axios.post` to a local backend, sets `localStorage` tokens upon success, provides basic alert-based error handling, and offers a hyperlink to the registration view.

## Register Form
*   **Location:** `src/components/Register.jsx`
*   **Current Responsibility:** Manages new user onboarding. Captures username, email, and password. Performs form validation and duplicate checking against the backend via API, sets tokens, handles error alert dialogs, and contains a link back to the login view.

## Buttons
*   **Theme Toggle Buttons:** Present in the `Header`. Switches state strings (e.g., "dark" to "light", "false" to "true"). They visually indicate their active state via border highlights (specifically the high-contrast toggle).
*   **Action Buttons (New Chat / Logout):** Trigger major routing or state resets. Styled with subtle hover states.
*   **Send Button:** Submits the chat input. Changes opacity on hover, and dims/disables cursor events when the `loading` prop is true.
*   **Delete Button (Sidebar):** Inline actions to permanently remove a chat history record.

## Empty States
*   **Initial Message:** Handled in `ChatPage.jsx` via the `initialMessages` array. When a new chat is initialized or an empty session is loaded, the chat window populates with a pre-coded greeting (`"👋 **Hello!** I am your *n8n chatbot*..."`) rather than an entirely blank screen.

## Loading States
*   **Typing Indicator (`TypingIndicator.jsx`):** Triggers conditionally inside `ChatWindow` when the `loading` state is active. It shows three CSS-animated bouncing dots and text "Bot is typing..." to provide system feedback during an asynchronous API fetch.
*   **Disabled Send Button:** To prevent duplicate requests, the `ChatInput` send button grays out while waiting.

## Error States
*   **Auth Alerts:** `Login` and `Register` use browser `alert()` dialogs to display error messages for missing fields, bad passwords, or invalid formats. 
*   **Chat Fetch Errors:** If the webhook API fails inside `ChatPage.jsx`, a programmatic fallback bot message is appended to the UI: `"❌ Unable to connect to the n8n server. Please check your workflow."`
