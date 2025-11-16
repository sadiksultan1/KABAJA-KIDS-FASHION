# Best Kids Fashion — Website (Starter)

This is a ready-to-customize static website for *Best Kids Fashion* (Bale Robe, Ethiopia).
It includes:
- 7 pages (index + page1..page6)
- Gallery with 8 visible photos + 8 additional photos in "See More"
- 5 background images (slideshow, CSS-based)
- Responsive layout, header, footer, and logo (SVG)
- Firebase placeholder config for future backend (auth, database, hosting)

## How to use
1. Edit files locally to add real photos in `images/` (replace `photo*.svg` and `bg*.svg`).
2. Replace Firebase config in `src/firebase-config.js` with your project's values.
3. To host on GitHub Pages:
   - Create a new repository and push these files to `main`.
   - In the repository settings -> Pages, choose the `main` branch and root folder.
4. For Firebase backend:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication, Firestore or Realtime Database, and Storage as needed.
   - Replace `src/firebase-config.js` and add Firebase init scripts.
   - Deploy using `firebase deploy --only hosting` if you set up Firebase Hosting.

## Notes
This is a starter template. I can:
- Improve styling or animations
- Create a custom logo PNG/SVG variants
- Wire up Firebase auth + database + hosting
- Deploy the site to GitHub Pages or Firebase hosting for you
