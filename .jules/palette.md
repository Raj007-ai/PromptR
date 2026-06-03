## 2025-06-03 - Accessible Hover Actions

**Learning:** Hiding interactive elements behind `opacity-0 group-hover:opacity-100` makes them inaccessible to keyboard users as they never become visible on focus, leading to "invisible tabs".
**Action:** Always pair `group-hover:opacity-100` with `focus-within:opacity-100` on the parent container, and add `focus-visible:opacity-100` with clear focus rings (e.g., `focus-visible:ring-2`) on the interactive element itself.