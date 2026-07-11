# CLAUDE.md — Developer Documentation

## Purpose
This repository hosts the modern, design-rigorous website for **Quattro Quarti Wedding & Events**, built with React 18, Vite, and Tailwind CSS. The site scores high-end weddings across Sorrento, the Amalfi Coast, and Naples.

## Design System & "4/4" Motif
- **Theme**: Dark, concert-poster aesthetic (`#0C0C0E` background, `#141417` raised cards, and `#C8A253` gold primary accent).
- **Typography**:
  - Display: `Bodoni Moda` (thin serif stems, high-contrast drama)
  - Body: `Jost` (geometric sans-serif)
  - Utility/Data: `Space Mono` (monospaced tracking labels and times)
- **Signature Concept (4/4)**: The brand name matches the 4/4 time signature. This is used as:
  - Watermark glyphs (`4` over `4`) in the mobile nav overlay, hero branding, and footer background.
  - The structured musical timeline row dividers.
  - A subtle animated equalizer waveform in the hero bottom section.

## How to Add Gallery Photos
1. Upload physical JPG/PNG photo assets into `/public/images/gallery/` (e.g. `live-performance.jpg`, `acoustic-duo.jpg`).
2. Open [src/data/gallery.js](file:///c:/Users/msie/OneDrive/Desktop/Vibe%20Coding/Quattro-Quarti-Sorrento/src/data/gallery.js) and update the `src` paths to match your assets.
3. Keep the aspect ratio classes (e.g. `md:aspect-[3/4]` or `md:aspect-[4/3]`) to preserve the masonry column heights.

## How to Add Real YouTube Video IDs
1. Open [src/data/videos.js](file:///c:/Users/msie/OneDrive/Desktop/Vibe%20Coding/Quattro-Quarti-Sorrento/src/data/videos.js).
2. Replace the placeholder video IDs (e.g. `dQw4w9WgXcQ` under `main` or `9bZkp7q19f0` under `subs`) with your actual YouTube video IDs from your channel: `UCUOjOt8XqpbTB2HsTnR6GHw`.

## Contact Form / Adding /api/contact.js Later
- The contact form in [src/components/Contact.jsx](file:///c:/Users/msie/OneDrive/Desktop/Vibe%20Coding/Quattro-Quarti-Sorrento/src/components/Contact.jsx) is visual-only and demonstrates inline form submission success (using `preventDefault()`).
- **To wire a serverless API endpoint on Vercel**:
  1. Create a `api/contact.js` file (or `api/contact.ts` if using TypeScript) in the project root.
  2. Implement a Vercel Serverless Function to receive the payload and dispatch it to an email provider (like SendGrid or Resend), or a Discord webhook:
     ```javascript
     export default async function handler(req, res) {
       if (req.method === 'POST') {
         const { name, email, phone, eventType, date, message } = req.body;
         // Send email or save to DB...
         return res.status(200).json({ success: true });
       }
       return res.status(405).json({ message: 'Method Not Allowed' });
     }
     ```
  3. Update `Contact.jsx`'s `handleSubmit` function to perform a `fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })`.

## Review & Logo Reminders
- Verify and update client review cards inside [src/data/reviews.js](file:///c:/Users/msie/OneDrive/Desktop/Vibe%20Coding/Quattro-Quarti-Sorrento/src/data/reviews.js) with fresh testimonials.
- If you have an official SVG logo, replace the inline text header inside `Navbar.jsx` and `Footer.jsx` with an `<img />` referencing the logo file.
