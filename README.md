# Anand Industries Website

A modern, responsive static website for Anand Industries (transformers and Star Light Torch).

## Run locally

Option 1: Open the `index.html` file directly in your browser.

Option 2: Use a local server (recommended):

- Python 3:
  ```bash
  cd /workspace
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

## Customize content

- Text and sections: Edit `index.html`.
- Colors and spacing: Edit `styles.css` (see CSS variables at the top).
- Interactions (menu, animations, lightbox, form message): Edit `script.js`.
- Images: Replace the `https://placehold.co/...` image URLs in `index.html` with your own image paths (e.g., `./assets/torch-pro.jpg`). Add your image files next to `index.html` or in an `assets/` folder and update the `src` attributes accordingly.

## Contact form

This demo uses client-side handling only. To make it send real emails:
- Use a service like Formspree or a simple backend endpoint.
- Replace the block inside `script.js` that shows the success message with a `fetch(...)` call to your API.

## Structure

- `index.html` – All sections and content
- `styles.css` – Theme, layout, responsive styles
- `script.js` – Nav toggle, reveal animations, lightbox, contact form UX

## Notes

- Sticky navbar, smooth scrolling, mobile menu, and simple fade/hover animations are included.
- Gallery images can be clicked to open a lightbox.
- The "Request a Quote" buttons jump to the Contact section.