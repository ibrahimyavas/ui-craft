# Launch checklist

For a real site going live. Check each item in the code or the running site and report it as **done**, **missing** or **needs you**. Fix what can be fixed; never fill gaps with invented facts.

| Item | Done means |
|---|---|
| Custom 404 page | Site's own style, a link home, and the server really returns status 404 |
| CTA above the fold | Visible without scrolling at 390×844 and 1440×900 |
| Meta title and description | Different on every page; title around 60 characters, description around 155 |
| Open Graph image | 1200×630, absolute URL, plus `og:title`, `og:description`, `twitter:card` |
| Favicon set | `favicon.ico` or SVG, 180px `apple-touch-icon`, 192 and 512px in the manifest |
| `robots.txt`, `sitemap.xml` | Both reachable, sitemap linked from robots, and no leftover `Disallow: /` or `noindex` from staging |
| Alt text on every image | Describes the content; decorative images get `alt=""`, not a missing attribute |
| Mobile breakpoints | No breakage at 360, 390, 768, 1024, 1440 |
| Sticky mobile CTA | On long sales pages only; respects `env(safe-area-inset-bottom)`, doesn't cover content or the cookie banner |
| Loading states | Every request over ~300ms |
| Form error states | Field errors, server error, offline; typed text is kept |
| Thank-you page | Own URL, says what happens next, `noindex` |
| Privacy policy, Terms | Pages exist and are linked in the footer |
| Cookie banner | Only if non-essential cookies are used; "Reject" as easy as "Accept"; nothing non-essential loads before consent |
| Analytics installed | Loads after consent where required; a test visit is recorded |
| Real contact address | A working address the business reads |

**Needs the user**: legal text, company details, contact address, analytics ID, domain. Ask for them in one list and leave a visible placeholder. Legal pages can be structured, but say plainly that the text needs review by someone qualified (in Turkey also KVKK information and consent text).

Search the project for `lorem`, `example.com`, `TODO`, `localhost` and test keys before calling it ready. Deploying is a separate step: do it only when asked.

For how it looks and feels, also go through §4 (final polish) of `../effects/references/feel.md`.
