# NOTES.md

# Accessibility Playground Notes

## Dialog Comparison

### My Dialog
- Built manually using React and TypeScript.
- Uses `role="dialog"`, `aria-modal`, and `aria-labelledby`.
- Supports keyboard navigation.
- Closes with the Escape key.
- Restores focus to the button after closing.

### shadcn Dialog
- Uses a Portal to render the dialog outside the normal DOM tree.
- Includes a built-in focus trap to keep keyboard focus inside the dialog.
- Provides an overlay and prevents interaction with background content.
- Includes reusable primitives with accessibility built in.

---

## Tabs Comparison

### My Tabs
- Built with React state.
- Uses `role="tablist"`, `role="tab"`, and `role="tabpanel"`.
- Supports Left and Right Arrow keys.
- Updates `aria-selected` and `aria-controls`.

### shadcn Tabs
- Uses reusable components with built-in accessibility.
- Handles keyboard interaction internally.
- Easier to customize and reuse across projects.

---

## Gaps I Found

1. shadcn Dialog automatically traps keyboard focus inside the modal, while my implementation required manual focus management.

2. shadcn Dialog renders through a Portal, ensuring it appears above other content and avoids layout issues.

3. shadcn components are more reusable and require less custom accessibility code.

---

## What I Learned

Building these components manually helped me understand ARIA roles, focus management, and keyboard accessibility. Reading the shadcn source showed how a production-ready component library handles these features in a reusable and maintainable way.