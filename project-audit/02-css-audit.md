# CSS Audit

## Every CSS File

1.  **`src/App.css`**: The main stylesheet used for the chat application, styling layouts, theme backgrounds, message bubbles, inputs, and the header.
2.  **`src/index.css`**: A global stylesheet that imports Tailwind base, components, and utilities layers. Also contains basic resets for `html`, `body`, and `#root`.

*Note: Auth components (`Login.jsx`, `Register.jsx`) use classes like `box`, `old`, `last` which are not present in either CSS file, indicating potentially missing or external styles not fully integrated into the project.*

## Every Component Importing CSS

*   **`src/main.jsx`** imports `import './index.css'`
*   **`src/components/ChatPage.jsx`** imports `import "../App.css"`

Other components inherit styles implicitly without directly importing CSS files.

## CSS Variables

*   **Current State:** There are no native CSS custom properties (e.g., `--primary-color`) used within the project.
*   **Impact:** This results in hardcoded color values repeated throughout `.app.light`, `.app.dark`, and `.app.high-contrast` rule blocks.

## Global Styles

*   The universal selector (`*`) sets `box-sizing: border-box;` in `App.css`.
*   The `body` tag removes margins and sets a system font stack.
*   `index.css` also attempts to enforce full height (`100%`) and a default background color (`#f9fafb`) on `html`, `body`, and `#root`.

## Component Styles

Classes are grouped primarily by structural elements:

*   **App Layout:** `.app` (flex container)
*   **Header:** `.chat-header`, 
`.header-left`, `.header-right`, `.title`, `.subtitle`, `.theme-btn`, `.contrast-btn`
*   **Chat Window:** `.chat-main`, `.message-row`
*   **Message Bubbles:** `.message-bubble`, `.user`, `.bot`
*   **Inputs:** `.input-section`, `.input-wrapper`, `.chat-input`, `.send-btn`
*   **Typing Indicator:** `.typing-indicator`, `.typing-dots`, `.typing-dot`, `@keyframes bounce`
*   **Markdown Elements:** Preformatted blocks (`pre`), inline code (`code`), lists (`ul`, `ol`), links (`a`) inside `.message-bubble`

## Duplicate Styles

*   **Hardcoded Colors:** Hex values like `#111827`, `#2563eb`, `#374151` are repeated across various class declarations to handle theming.
*   **Padding/Radius:** Repeated specific rem values (`0.5rem`, `0.75rem`) for inputs and bubbles.
*   **Box Shadows:** Identical box shadow values are duplicated in `.message-bubble.user.light.high-contrast` and `.message-bubble.bot.light.high-contrast`.
*   `.app.dark` and `.app.dark.high-contrast` declare the same `background-color: #111827;`.

## Inline Styles

There are no inline styles (`style={{ ... }}`) found in the audited React components. All styling relies strictly on CSS classes.

## Unused Classes

*   `Login.jsx` uses: `box`, `old` (commented out), `last`.
*   `Register.jsx` uses: `box`, `old` (commented out), `last`.

These classes do not appear in `App.css` or `index.css`. If Tailwind isn't specifically generating them as custom additions (unlikely), they are undefined/unused.
*   Tailwind utility classes are generally unused in the source files, despite the project being configured with PostCSS/Tailwind dependencies.

## Media Queries

The `App.css` file contains two responsive breakpoints:

1.  **`@media (max-width: 768px)`**: Adjusts the `max-width` of `.message-bubble` to `85%`.
2.  **`@media (max-width: 480px)`**: Tightens padding across `.chat-header`, `.chat-main`, `.message-bubble`, `.input-section`, and scales down font sizes for `.title` and `.theme-btn`.

## Current Styling Strategy

*   **Vanilla CSS + BEM-ish Classes:** The project uses plain CSS classes mapped closely to component structures (e.g., `.chat-header`, `.input-section`).
*   **Class-Based Theming:** Theme states are managed by appending modifying classes (`light`, `dark`, `high-contrast`) to the root `.app` container, which cascade down through descendant selectors (e.g., `.app.dark .chat-input`).
*   **Abandoned Tailwind:** Although Tailwind is installed, configured in `tailwind.config.js`, and imported in `index.css`, utility classes are not actually used in the JSX files. The project relies entirely on bespoke CSS written in `App.css`.
