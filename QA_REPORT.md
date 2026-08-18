# W04 Production Deploy v1 — Static QA

- PASS — Exactly 8 HTML routes
- PASS — Responsible Use route exists
- PASS — Build script publishes Responsible Use
- PASS — Build script publishes sitemap.xml
- PASS — All routes use index,follow
- PASS — Review banner removed everywhere
- PASS — Each route has one self-canonical
- PASS — All canonicals use final Render host
- PASS — GSC tag exact and homepage-only
- PASS — Homepage Article schema present
- PASS — One owner-page backlink
- PASS — One BetPro ID homepage backlink
- PASS — Zero money-site backlinks on support/legal routes
- PASS — One WhatsApp control on each route
- PASS — Live Formspree endpoint active
- PASS — Form honeypot present
- PASS — Safety confirmation required
- PASS — No file upload input
- PASS — Privacy Policy names Formspree
- PASS — robots.txt allows crawling
- PASS — robots.txt references final sitemap
- PASS — Sitemap has exactly 8 URLs
- PASS — Sitemap uses final host for all URLs
- PASS — Render config has no X-Robots-Tag
- PASS — Render service name is clean
- PASS — Locked homepage remains exactly 3,500 words
- PASS — Exact focus phrase remains 26 occurrences

**Final host:** `https://betpro-login-sign-up.onrender.com/`
**Formspree endpoint:** `https://formspree.io/f/mwlewbbq`
**Locked homepage words:** 3500
**Exact `BetPro Login Sign Up` occurrences:** 26

## Post-deploy checks still required
- Confirm all 8 live routes return successfully, especially `/responsible-use/`.
- Submit one safe dummy editorial message and confirm Formspree delivery.
- Verify the exact Render URL-prefix property in Google Search Console.
- Submit `/sitemap.xml`.
- URL Inspection → Test Live URL → Request Indexing for the homepage.
- Only after the clean service is confirmed should the old review service be deleted.
