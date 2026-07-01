# Theme Implementation Audit

## Dark Mode
*   **Implementation:** Activated by appending the `.dark` class to the `.app` root container and recursively passing a `theme="dark"` prop down to structural components.
*   **Behavior:** Shifts layout backgrounds from `#f9fafb` to `#111827`, header/input backgrounds to semi-transparent white/gray overlays (`rgba(255,255,255,0.05)`, `rgba(55,65,81,0.3)`), and text from `#374151` to `#f3f4f6` (off-white).
*   **Persistence:** Saved to `localStorage` under the key `"ui_theme"`.

## Light Mode
*   **Implementation:** The default state, activated by the `.light` class on the `.app` container (or the absence of the `.dark` class). 
*   **Behavior:** Uses a traditional white/gray-scale UI.
*   **Persistence:** Saved to `localStorage` under the key `"ui_theme"`.

## High Contrast Mode
*   **Implementation:** An independent boolean state layered on top of the primary theme. Triggered by appending the `.high-contrast` class.
*   **Behavior:** Replaces default interactive colors (like the primary blue button) with stark combinations, such as bright yellow (`#eab308`) and solid black text. It introduces heavier box shadows to distinguish layered elements, particularly for dark mode where borders/shadows are traditionally subdued.
*   **Persistence:** Saved to `localStorage` under the key `"ui_high_contrast"`.

## Theme Switching Logic
*   **State Management:** Resides inside `ChatPage.jsx`. `theme` and `highContrast` are tracked via React `useState` hooks.
*   **Initialization:** The state initializes lazily, reading directly from `localStorage` on component mount.
*   **DOM Manipulation:** A `useEffect` hook syncs the React state with the physical DOM by adding/removing the `"dark"` class on the `document.documentElement` (`<html>` tag), although component-level styling is managed by `.app.dark` classes.
*   **Prop Drilling:** The states are passed as props down the tree to `Header`, `ChatWindow`, `ChatInput`, and `MessageBubble` to conditionally append CSS classes.

## CSS Variables
*   **Status:** There are **zero** CSS custom properties (`var(--name)`) implemented in the codebase.

## Hardcoded Colors
*   Because there are no CSS variables, hex codes and rgb/rgba values are hardcoded repeatedly across the CSS file.
*   **Examples:** `#111827` (Dark BG), `#f9fafb` (Light BG), `#2563eb` (Primary Blue), `#374151` (Dark Gray), `#facc15` (Contrast Border), `#ffffff` (White). 

## Theme Architecture
*   **Current Paradigm:** The architecture relies on cascading CSS overrides. The base styles assume Light Mode, and `.dark` modifier classes explicitly overwrite rules (e.g., `.app.light .chat-input { ... }` vs `.app.dark .chat-input { ... }`).
*   **Coupling:** The React layer is tightly coupled to the styling layer because the React components have to explicitly calculate and inject string templates for classes: ``className={`message-bubble ${message.role} ${theme} ${highContrast ? "high-contrast" : ""}`}``.

## Opportunities for Better Organization
1.  **Introduce CSS Custom Properties:** Replace all hardcoded hex codes with CSS variables scoped to the `.light` and `.dark` blocks. This eliminates the need for deeply nested CSS selectors and reduces file size.
2.  **Remove Prop Drilling:** If CSS variables are applied at the `.app` or `:root` level, child components (`MessageBubble`, `ChatInput`, etc.) no longer need to know what theme is active. The browser will automatically resolve `background-color: var(--bg-surface)` based on the parent container's class.
3.  **Consolidate Tailwind Configuration:** The project installs and configures Tailwind CSS, but abandons it in favor of vanilla CSS. Adopting Tailwind's built-in `dark:` variants would streamline the entire theme architecture and remove the need for `App.css`.
