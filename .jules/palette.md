## 2025-02-28 - Keyboard Accessibility for Hover-Revealed Elements
**Learning:** When hiding interactive elements behind `opacity-0 group-hover:opacity-100` classes, keyboard accessibility is often broken because tab navigation doesn't trigger the hover state.
**Action:** Pair hover classes with `focus-within:opacity-100` on the parent container, and `focus-visible:opacity-100` with clear focus rings (e.g., `focus-visible:ring-2 outline-none`) on the interactive element itself to ensure keyboard users can discover and use these elements.
