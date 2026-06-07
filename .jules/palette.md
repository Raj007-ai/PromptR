## 2024-06-07 - Ensure keyboard accessibility for hover-revealed elements
**Learning:** Elements hidden with `opacity-0 group-hover:opacity-100` are inaccessible to keyboard users because they cannot hover, but they can focus.
**Action:** When hiding interactive elements behind `opacity-0 group-hover:opacity-100` classes, ensure keyboard accessibility by pairing them with `focus-within:opacity-100` on the parent container, and `focus-visible:opacity-100` with clear focus rings (e.g., `focus-visible:ring-2`) on the interactive element itself.
