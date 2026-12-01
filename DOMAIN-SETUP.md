# Dual-domain website

This build keeps the existing personal site and archive on dulca.life and serves a separate professional portfolio on dulcarex.com, using the same React codebase and visual identity.

## Domain routing
- `dulca.life` / `www.dulca.life`: existing personal site, Media Archive, Creative, YouTube.
- `dulcarex.com` / `www.dulcarex.com`: professional portfolio with About, Projects, Resume, Contact.
- The personal header links to `https://dulcarex.com` as PORTFOLIO.
- The professional header links to `https://dulca.life` as PERSONAL.

## Assets
- `public/resume.pdf` is the supplied resume PDF.
- `public/portrait.jpg` is the supplied portrait image.

## Deployment
Deploy this code to the existing Vercel project with both domains attached. Keep all existing production environment variables and the existing Neon database. Do not reset or recreate the database.
