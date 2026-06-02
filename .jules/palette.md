## 2024-05-24 - Keyboard Accessibility for Hover Actions
**Learning:** Hidden interactive elements (like icon-only actions on hover) are completely inaccessible to keyboard users because they lack focus states that would make them visible during tabbing.
**Action:** Pair `opacity-0 group-hover:opacity-100` classes with `focus-within:opacity-100` on the parent container, and add `focus-visible:opacity-100 focus-visible:ring-2` to the interactive element itself to ensure keyboard accessibility.
