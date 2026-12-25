# Kailee Madden’s portfolio

This is a static GitHub Pages site with no build step. All content and links work without JavaScript.

## Local preview

From the repository root, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/) and refresh after editing. Press Ctrl+C to stop the server.

## Editing

- Edit the page text, headings, and links in `index.html`. Keep the title, description, and social preview metadata in sync.
- Place public images in `images/` and documents in `pdf/`. Use relative links, descriptive alt text, and clear PDF labels.
- Edit `styles.css` for layout and colors. All styles and fonts are local to the site or device.
- `app.js` adds the dark mode button and remembers the chosen theme in local storage. Clear the site's `theme` key and reload to follow the system again.

Before publishing, check the links and keyboard navigation, preview both themes on wide and narrow screens, and reload with JavaScript disabled. Run `node --check app.js` after script changes if Node.js is installed.

Confirm the publishing source in the repository’s GitHub Pages settings before deploying.
