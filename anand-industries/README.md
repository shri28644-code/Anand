# Anand Industries Website

A clean, modern, responsive company website for Anand Industries, featuring the Star Light Torch product line and industrial/commercial transformers.

## Quick Start

Option 1 — Open from filesystem:
- Double-click `index.html` in your file browser to open in your default browser.

Option 2 — Using a local server (recommended for smooth scrolling and correct relative paths):

```bash
# From the project root
python3 -m http.server 5173 --directory .
# Then open http://localhost:5173 in your browser
```

Or with Node.js:

```bash
npx serve -l 5173 .
# Then open http://localhost:5173
```

## Project Structure

```
.
├── index.html        # Main page. Edit text, links, and section content here
├── styles.css        # All site styles. Colors, spacing, responsive rules
├── script.js         # Mobile menu, animations, and contact form handler
└── assets/
    └── images/       # Put your real images here (logo, products, etc.)
```

## Customization Guide

- Branding/logo:
  - Replace the brand text in `index.html` header or swap with an image: place your logo at `assets/images/logo.png` and update the `<img>` tag accordingly.

- Colors & theme:
  - Edit CSS variables at the top of `styles.css` to change theme colors (navy/gold).

- Images:
  - Replace placeholder image URLs (from placehold.co) in `index.html` with your files, e.g. `assets/images/hero.jpg`, `assets/images/torch-classic.jpg`, etc.
  - Keep descriptive `alt` text for accessibility and SEO.

- Star Light Torch variants:
  - Update product names/specs in the "Star Light Torch" gallery section of `index.html`.

- Transformers:
  - Update types/applications/specs in the "Transformers" gallery section of `index.html`.

- Contact details:
  - Update address/phone/email in the Contact Us section of `index.html`.

- Contact form:
  - The form currently shows a success message without sending data.
  - To collect submissions, set `action` in the `<form>` tag to a service like Formspree/Formspark, or connect to your backend.

## Notes

- The navigation bar is sticky, internal links scroll smoothly, and sections fade in as they appear.
- The site is responsive for desktop and mobile.
- All images use `loading="lazy"` where appropriate for performance.