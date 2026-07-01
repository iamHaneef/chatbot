# Reusable Components & Patterns Audit

## Buttons
*   **Standard Action Buttons (`.theme-btn`):** Use transparent backgrounds with a subtle border. Feature an opacity fade and a faint background highlight on hover. Used primarily in the Header.
*   **Toggle Buttons (`.contrast-btn`):** Similar to action buttons, but possess an `.active` state that colors the border yellow (`#facc15`).
*   **Primary/Submit Buttons (`.send-btn`, `.last`):** Solid background color (usually Blue `#2563eb`), white text, rounded corners (`0.5rem`). Feature an opacity drop on hover and a half-opacity cursor-blocked state when disabled. The high contrast mode overrides this button to bright yellow (`#eab308`) with black text.
*   **Inline Text Buttons:** The sidebar "Delete" button lacks specific reusable styling, relying heavily on native HTML browser defaults.

## Cards & Containers
*   **Application Wrapper (`.app`):** A full-height (`100vh`) flex column that governs the entire layout frame and controls global background colors across themes.
*   **Chat View Wrapper (`.chat-main`):** An auto-overflowing, flex-based container that holds vertical lists of items with consistent padding (`1rem`).
*   **Auth Container (`.box`):** Used in Login and Register forms, seemingly a central floating box (though CSS for `.box` isn't declared in `App.css`).

## Forms & Inputs
*   **Text Inputs (`.chat-input`):** A flexible, bordered element with rounded corners (`0.5rem`). Uses a subtle resting box-shadow. On focus, it overrides the default browser outline with a custom blue box-shadow (`box-shadow: 0 0 0 2px #3b82f6`). Background and text colors adapt based on theme mode.
*   **Auth Inputs:** `Login.jsx` and `Register.jsx` use bare `<input>` elements tied to the undocumented `.box` parent scope.

## Typography
*   **Font Stack:** Standardized on a generic system stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
*   **Hierarchy:**
    *   **Titles (`.title`, `h1`, `h3`):** Emphasized with `font-weight: 600` and larger sizing (`1.125rem`).
    *   **Subtitles/Meta (`.subtitle`, `.mode-info`):** De-emphasized using gray colors (`#9ca3af`) and small sizing (`0.75rem`).
    *   **Body Text:** Defaults to `0.875rem` (14px equivalent) with a taller `line-height: 1.625` for chat readability.

## Colors
*   **Light Theme Backgrounds:** `#f9fafb` (Base layout), `#ffffff` (Headers/Inputs).
*   **Dark Theme Backgrounds:** `#111827` (Base layout), `rgba(255, 255, 255, 0.05)` (Headers).
*   **Text Colors:** `#374151` (Light theme text), `#111827` (Bot text light), `#ffffff` / `#f3f4f6` (Dark theme / Primary elements text), `#9ca3af` (Secondary text).
*   **Primary Brand:** Blue (`#2563eb`, `#3b82f6`).
*   **Accent/Contrast Brand:** Yellow (`#facc15`, `#eab308`).

## Border Radius
*   **Standard Rounded Elements:** Buttons and inputs use `0.375rem` or `0.5rem` for softly rounded edges.
*   **Message Bubbles:** Use a pronounced rounded edge of `1rem`, systematically dropping one corner's radius to `0` depending on the sender (bottom-right for user, bottom-left for bot) to simulate a speech bubble tail.

## Shadows
*   **Elevation 1 (Subtle):** `0 1px 2px 0 rgba(0, 0, 0, 0.05)` applied to resting inputs.
*   **Elevation 2 (Standard):** `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)` applied to the Header and Light Mode/High Contrast message bubbles to separate them from the background.
*   **Elevation 3 (Floating):** `0 10px 15px -3px rgba(0, 0, 0, 0.1)` applied in Dark High Contrast mode for message bubbles to force extreme depth against a dark background.

## Hover Effects
*   **Buttons:** Standardized on `transition: opacity 0.2s` with `opacity: 0.8` or `0.95` on hover.
*   **Theme Buttons:** Uses a subtle semi-transparent white background (`rgba(255, 255, 255, 0.05)`) on hover to create a highlight effect without adding borders.

## Animations
*   **Typing Dots:** A CSS keyframe animation (`@keyframes bounce`) that shifts the element on the Y-axis. Applied identically to three sequential `.typing-dot` elements using `animation-delay` (`0.08s`, `0.16s`) to create a cascading, cyclical wave effect.
*   **Transitions:** Smooth fading between UI themes using global transition properties `transition: background-color 0.2s, color 0.2s;` on the `.app` wrapper container.

## Layout Patterns
*   **Application Shell:** A `flex-direction: column` spanning `100vh` ensures the Header sticks to the top, the Chat Window stretches to fill available vertical space (`flex: 1`), and the Input Section sticks to the bottom.
*   **Horizontal Alignment:** Flexbox is consistently used for side-by-side alignment, leveraging `align-items: center` and `justify-content: space-between` (Header) or `justify-content: flex-end/flex-start` (Message alignment). Gap utility (`gap: 0.75rem`) replaces margin for spacing.
