# ARYA 2027 — Interlinked
**Two worlds. One pulse.**

A responsive techno-cultural festival website created for the KBS Web Team selection task. Event dates, programming and contact information are illustrative project content; this project is not an official festival announcement.

## Local setup
1. Extract the ZIP.
2. Open the ARYA-2027 folder in VS Code.
3. Right-click index.html and choose Open with Live Server. Alternatively, open index.html directly in a browser.
No installation or build command is needed.

## Technology
- HTML5 for semantic content, forms and section structure.
- CSS3 for responsive layout, custom properties, dark/light themes and animations.
- Vanilla JavaScript for filtering, day selection, mobile menu, countdown, form validation and scroll effects.
- Original generated desktop and portrait hero artwork, six generated event illustrations, plus a custom CSS wordmark, based on the approved visual concept (not an external festival asset).

## Features
Navigation, hero, about, activities, event schedule, client-side registration, footer, dark/light mode, smooth scrolling, mobile layout, countdown, event filters, event photography-style illustrations, expandable FAQs, pointer movement, a subtle fusion glow and staggered wordmark reveal animations.

## How to test
- Click each navigation link and verify it scrolls to the appropriate section.
- Switch theme and refresh; the preference should persist.
- Resize the viewport to mobile width; use the navigation menu.
- Select Technical, Cultural, and Fusion filters; verify only matching event cards appear.
- Switch between 13 and 14 February.
- Click an event's Register button; it should preselect the event in the form.
- Try submitting with fields missing or an invalid email, such as k@K; the browser should reject it.
- Submit valid test values; a confirmation should appear. Edit any field or choose a different event; the old confirmation should disappear. No data is transmitted.
- Enable reduced-motion preferences to see the motion-friendly version.

## Important limitations
This is a frontend project. Registration displays a confirmation but does not store or transmit registration details. The contact address and social links are sample contact and general platform links; replace them with authorized event-specific links if applicable. A public GitHub repository and live deployment are separate submission steps.

## Deployment
Create a public GitHub repository, upload the folder contents, and import the repository in Vercel as a static website (no build step and no framework). Verify both public links before submitting.

## Learning map
index.html defines the visible elements. style.css controls the appearance, responsiveness and keyframes. script.js adds behavior via event listeners, data attributes, DOM updates, browser validation and timers. Read the numbered comments and recreate a feature independently before the interaction round.
