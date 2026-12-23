# Ahamed Zubair — 3D React Portfolio

A React + Vite conversion of the supplied interactive isometric 3D portfolio. The original Three.js / React Three Fiber room, GLTF model, object interactions, and motion are retained, with portfolio panels updated using the supplied resume and profile photo.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The deployable site is generated in `dist/`.

## Deploy to Vercel
Import this folder/repository into Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

## Personal integrations
- Resume: original supplied PDF at `public/resume.pdf`, downloaded through the navigation button.
- LinkedIn: actual URL extracted from the supplied resume.
- Phone and email: `tel:` and `mailto:` links use the supplied resume details.
- GitHub: not included because no GitHub profile URL was supplied. Add a verified URL in `src/App.jsx` and the profile panel in `src/models/Blinds.js` if you want it shown.
- Contact form: validates the fields in the browser and prepares a message in the visitor's default email application using `mailto:`. It does not send in the background. For direct website submissions, configure a backend or an email service (for example, Formspree or EmailJS) and update `ContactForm` in `src/App.jsx`.

## Main project structure
```text
public/                 Static files, original resume, GLTF scene and profile image
src/App.jsx             Main application, navigation, panels and contact form
src/Models.js           Interactive 3D room composition
src/components/         Canvas camera, loader and overlay
src/models/             Original interactive 3D object components
src/styles/             Responsive portfolio styles
src/assets/             Profile image source asset
```

## Notes
Resume education values and dates are displayed as written in the supplied resume. The GitHub URL remains unset rather than fabricated. No backend credentials or external email-service keys are included.
