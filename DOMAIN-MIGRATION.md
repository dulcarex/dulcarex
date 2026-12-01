# Dulca domain split

This build uses one shared React/Vite codebase and chooses the site experience from the request hostname:

- `dulcarex.com` and `www.dulcarex.com`: professional portfolio.
- All other hostnames (including `dulca.life`): personal site with the existing archive and creative pages.

## Vercel setup

1. Keep the existing Vercel project and its existing production environment variables. Do not create a new Neon database.
2. In Vercel → Project → Settings → Domains, add `dulca.life` and `www.dulca.life` to the existing project. Keep `dulcarex.com` and `www.dulcarex.com` attached too.
3. At the domain registrar, use the DNS records Vercel displays for each domain. Do not guess DNS values; Vercel may show different records depending on the account/project.
4. Deploy this code to the existing project.
5. Test `dulca.life/archive`, `dulca.life/creative`, and `dulcarex.com` after DNS/SSL finish provisioning.

The existing Neon database and its contents are unchanged. The archive API remains enabled on the shared deployment; the professional homepage does not call the archive API.

## Before publishing the professional portfolio

The professional homepage is an initial draft based on known project context. Review the biography, project descriptions, contact email (`hello@dulcarex.com`), and add/replace the resume link and verified project details before treating it as a finished CV/portfolio. No resume or email address was fabricated as a verified contact channel; the email shown is a placeholder and should be replaced if it is not configured.
