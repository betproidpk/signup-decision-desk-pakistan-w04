# W04 — Sign-Up Decision Desk Pakistan — Production Deploy v1

Final production host:
`https://betpro-login-sign-up.onrender.com/`

Formspree:
`https://formspree.io/f/mwlewbbq`

## Production state
- 8 HTML routes
- index,follow
- final self-canonicals
- final Open Graph/Twitter metadata
- JSON-LD on every route; Article schema on homepage
- exact homepage GSC verification meta tag
- production robots.txt
- 8-URL sitemap.xml
- live Formspree editorial form
- honeypot and required sensitive-data safety confirmation
- Privacy Policy names Formspree
- one owner-page contextual backlink
- one BetPro ID homepage contextual backlink
- zero money-site links on support/legal routes
- WhatsApp support route retained on every page
- `/responsible-use/` included in the Render build
- no review noindex controls remain

## Deployment
Commit the extracted contents to the existing W04 GitHub repository on `main`.
The clean Render service should auto-deploy with:
- Build Command: `bash build.sh`
- Publish Directory: `dist`

## Closure checks
1. Confirm homepage and all seven support/legal routes.
2. Test one safe Formspree submission.
3. Verify GSC.
4. Submit `https://betpro-login-sign-up.onrender.com/sitemap.xml`.
5. URL Inspection → Test Live URL → Request Indexing.
6. Delete the old review service only after the clean production service passes.
