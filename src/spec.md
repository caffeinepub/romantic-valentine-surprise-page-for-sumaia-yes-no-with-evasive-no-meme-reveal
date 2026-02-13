# Specification

## Summary
**Goal:** Add a swipe-left transition from the existing couple photo page to a new final love message page.

**Planned changes:**
- Add a new post-photo UI state/page after the current accepted/couple-photo page in `frontend/src/App.tsx`.
- Implement swipe/drag-left gesture handling on the couple photo (`/assets/IMG_5144.jpeg`) to transition to the new final page after passing a reasonable threshold (works on iPad Chrome touch and desktop pointer dragging).
- Create the new final page with the exact provided message text, keeping the existing romantic pink/white theme, readable typography, and responsive layout for iPad.

**User-visible outcome:** After tapping “Yes,” the user sees the couple photo page as before; swiping/dragging left on the photo transitions to a final page that displays the full love message in a matching romantic style.
