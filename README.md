# W04 — Sign-Up Decision Desk Pakistan — Review Build v2

Status: REVIEW BUILD — NOINDEX

## Render deployment
Suggested Git repository:
`signup-decision-desk-pakistan-w04`

This package includes:
- `render.yaml`
- `build.sh`
- root `index.html`
- all seven support/legal routes
- original image assets
- review `robots.txt`

Recommended Render path:
1. Put the extracted contents in a GitHub repository.
2. In Render, choose **New > Static Site** and connect that repository.
3. If Render reads the Blueprint automatically, confirm the values.
4. Otherwise use:
   - Build Command: `bash build.sh`
   - Publish Directory: `dist`
5. Keep the service in review mode.

## Review safeguards
- Every HTML route has `noindex,nofollow,noarchive`.
- `robots.txt` blocks crawling.
- `render.yaml` adds `X-Robots-Tag: noindex, nofollow, noarchive`.
- Contact form is disabled.
- No production sitemap or GSC verification is published.
- Final canonicals wait until the generated `onrender.com` hostname is known.

## Links
- One homepage owner link:
  https://betpro-id.pk/blog/betpro-login-sign-up/
- Zero money-site links on support/legal routes.
- WhatsApp on every HTML route:
  https://sportsids.com/NewID

## v2 target
Clean review host: `https://betpro-login-sign-up.onrender.com/`
