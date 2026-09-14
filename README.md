# Tufail Anjum — Portfolio

A professional React + Bootstrap portfolio built around one central profile data file so it can be updated over time without rewriting the whole website.

## Stack

- React 19
- Vite
- Bootstrap 5.3
- Bootstrap Icons
- Custom CSS
- Responsive design
- Scroll reveal animations
- Typing animation
- Accessible contact links
- Vite production build

React and Bootstrap are used as the foundation; the custom CSS provides the visual identity, animation and layout polish.

## Run locally

From this folder:

```bash
npm install
npm run dev
```

Then open the local URL Vite prints, normally:

```text
http://localhost:5173/
```

## Production build

```bash
npm run build
npm run preview
```

The production output is created in:

```text
dist/
```

## Where to update your information

Almost all personal portfolio data is centralized here:

```text
src/data.js
```

Update:

- name
- email
- phone / WhatsApp
- GitHub
- Facebook
- university
- skills
- roles
- projects
- journey
- services

This means you can keep the design and update your information as your career grows.

## Contact form

The contact form intentionally opens the visitor's email application with a pre-filled message using `mailto:`. It does not require a backend.

For a production contact system later, connect the form to a backend API or an email service.

## Deployment

### Vercel

1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

### Netlify

1. Push the project to GitHub.
2. Import the repository into Netlify.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Deploy.

### GitHub Pages

Because this is a Vite SPA, configure the correct base path if deploying to a repository subpath. For the easiest professional URL, Vercel or Netlify is recommended.

## Before publishing

- Replace project roadmap cards with real GitHub/live-demo links as projects are completed.
- Add a professional photo if desired.
- Add LinkedIn when you have your profile URL.
- Add a real resume PDF when ready.
- Never list a technology as an expert skill unless you can explain and use it.


## Add your profile photo

1. Choose a professional portrait.
2. Rename it exactly:
   `profile.jpg`
3. Put it inside:
   `public/profile.jpg`
4. Restart the dev server if necessary.

The same image automatically appears in:
- the animated hero profile circle
- the About profile card

Recommended photo:
- clear face
- good lighting
- simple background
- portrait orientation
- JPG or PNG

If you prefer PNG, change `image: "/profile.jpg"` in `src/data.js` to `image: "/profile.png"` and place that file in `public/`.
