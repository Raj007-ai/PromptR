## 2024-06-25 - Fix hidden elements keyboard accessibility
**Learning:** When using `opacity-0 group-hover:opacity-100` to hide interactive elements until hovered, it creates an accessibility issue where keyboard users cannot see the element when it receives focus.
**Action:** Pair `opacity-0 group-hover:opacity-100` with `focus-within:opacity-100` on the parent container, and add `focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-opacity-50 outline-none` to the interactive child element to ensure clear visibility and focus indication for keyboard navigation.
