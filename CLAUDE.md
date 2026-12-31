# Instructions for Claude Code

This is the source of https://walihdamini.com, the professional portfolio of Walihd Amini. Read this file first, then [PROJECT_STATUS.md](PROJECT_STATUS.md) for where things stand. [README.md](README.md) has the how-to steps, [DEPLOYMENT.md](DEPLOYMENT.md) covers publishing and rollback, [ROADMAP.md](ROADMAP.md) lists future work and [CHANGELOG.md](CHANGELOG.md) the history.

## Rules that always apply

1. **Ask before publishing.** Do not commit, push, merge or publish without the owner's explicit approval. Approval covers only the action it was given for. The owner merges into `main`.
2. **Never invent content.** No made-up experience, job titles, metrics, project results, certifications, award details or screenshots. If something is unconfirmed, ask.
3. **This repository is public.** Never add passwords, private API keys, access tokens, resumes, phone numbers, home addresses, employer records or private documents. Anything committed stays in the history, even if deleted later.
4. **Preserve what works.** Do not remove approved features or content unless asked.
5. **External services need approval.** Do not create accounts, change service settings or send test submissions without it.

## Purpose

Present the owner to recruiters and hiring managers as a multidisciplinary professional in data analytics, business intelligence, applied AI, financial analytics, information technology, cybersecurity and business operations. Public safety experience is kept, but is not the main focus. It should feel like a modern professional portfolio, not an academic CV.

## Architecture

- Plain HTML, CSS and JavaScript on GitHub Pages. No build step, framework, package manager, backend or paid service.
- Published from the `main` branch at the root of the custom domain.
- Public pages: `index.html`, `expertise/`, `career/`, `resume/` and `404.html`. `projects/` is built but not published.
- Styles: `assets/css/tokens.css` (colors, type, spacing), `base.css`, `components.css`.
- Scripts: `theme.js`, `site.js` (menu, copy buttons, page counts), `skill-filter.js`, `project-filter.js`, `resume-request.js`.
- `_config.yml` lists files that must not be published. GitHub Pages also skips folders starting with `_`. **Never add a `.nojekyll` file**, or those folders go public. Add any new internal document in the root folder to `_config.yml`.
- The header and footer are repeated in every page. Change them everywhere, including `_templates/`.
- External services: Formspree (resume requests) and Cloudflare Web Analytics.

## Design

- Navy `#0D1B2A` and gold `#C9A84C`, with cream `#F5F0E8`. Use the tokens in `tokens.css`, not new color values.
- Playfair Display for headings and Lato for text, both hosted in `assets/fonts/`.
- Light and dark mode are each designed on purpose. Tokens use `light-dark()`. Never simply invert colors.
- Restrained and professional: no decorative effects, heavy animation or excess whitespace.
- No skill ratings or proficiency percentages. Skills carry an evidence label instead: professional, academic, independent or learning.
- Award photographs may only be resized and compressed. Never retouch or AI-enhance them.

## Approved content

Change these facts only when the owner says so.

| Employer | Title | Dates |
|---|---|---|
| Divine West Gallery | Managing Director | July 2025 – Present |
| Santa Fe County, Regional Emergency Communications Center (RECC) | Emergency Communications Specialist III | June 2025 – Present |
| Bernalillo County, Emergency Communications | Emergency Communications Operator I (ECO I) | March 2022 – June 2025 |
| CoreEthicAI (Cambridge, Massachusetts, remote) | Senior Data Analyst | January 2022 – Present |
| T-Mobile | Customer Service Expert | September 2019 – January 2022 |
| Verizon Wireless | Customer Service Advocate | June 2015 – October 2018 |
| Santa Fe Gem & Beads | Business Analyst | August 2010 – Present |

- Show only these seven employers, never combined. Do not imply data analyst work at Divine West Gallery.
- **Education:** MS in Cybersecurity and Business Analytics, cybersecurity concentration, University of New Mexico, Anderson School of Management: admitted, starts January 2027, expected December 2027. BBA, same school: completed. Show no BBA dates or GPA.
- **Awards:** Lifesaving Award, Bernalillo County Sheriff's Office, second quarter 2023, with its photo. Legends Award, Verizon Wireless, 2017: top 2% **within the Customer Care workgroup**, never companywide.
- **Certifications:** hidden. Do not publish any without approval.
- **Contact:** walihdamini@gmail.com (primary), walihd.amini@coreethicai.com (alternative), LinkedIn and GitHub. No other email addresses and no phone number.
- **Locations:** Albuquerque, New Mexico and Cambridge, Massachusetts, under the heading "Locations". Do not say the owner lives in either.

## Functionality to preserve

- Responsive navigation, the theme button and its saved choice, and links that work without a mouse.
- Skill search and discipline filters, with choices kept in the page address so views can be shared.
- Email copy buttons.
- Resume Request Center: required fields, email check, hidden spam trap (`_gotcha`), loading state, no double sending, entries kept after a failure, success shown only after Formspree confirms, and an email fallback. Resumes are never downloadable and never sent automatically.
- Privacy notice at `resume/#privacy`, linked from every footer. Keep it accurate if a service changes.
- Cloudflare snippet exactly once per public page, just before `</body>`, and never in `_templates/`. The code in `site.js` that keeps section links and skill searches from counting as page views must stay.
- Hidden project area: the page, filters, case study template and featured section. See "Turn projects on" in the README.
- The custom 404 page. It is the only page whose links start with `/`; the others use relative links.

## Custom domain

`CNAME` contains `walihdamini.com` and must never be deleted, renamed or changed without approval. Canonical addresses, `og:` tags, structured data, `sitemap.xml` and `robots.txt` all use https://walihdamini.com. HTTPS is enforced. The `www` and old `github.io` addresses redirect there.

## Workflow

1. `git fetch origin`, then branch from the latest `origin/main`. Name release branches `portfolio-vX.Y.Z`. Check for uncommitted work first.
2. Make the change and preview it locally.
3. Test it (below) and update `CHANGELOG.md` and `PROJECT_STATUS.md`.
4. Summarize the changes and results, say what was not tested, and wait for approval.
5. After approval: commit, push the branch and open a pull request. The owner merges it. If Git has no GitHub sign-in, the owner can publish the branch from GitHub Desktop.
6. After the merge, check the live site with the list in `DEPLOYMENT.md`.

Commits are public. Use the owner's GitHub `noreply` address as the author, not a personal one.

### Testing

There is no test suite in the repository. For each change, check what applies:

- Every public page in light and dark mode, at about 320, 375, 768 and 1280 pixels wide, with no sideways scrolling.
- No console errors or broken links or images. Links to `projects/` in the page code are expected while projects are hidden.
- Keyboard: every control reachable, with visible focus. Target WCAG 2.2 AA.
- Lighthouse: aim for 90 or higher in every category. Version 2.1.2 scored 100.
- The site at the domain root, and a made-up address for the 404 page. The simple preview server shows its own 404 page, so open `/404.html` instead.
- **Form tests must intercept requests to Formspree.** A local preview has the live address, so submitting it can send a real request. Real delivery tests are done by the owner and clearly labeled as tests.
- Block `cloudflareinsights.com` during automated tests, so they do not affect the visitor statistics.

## Working on more than one computer

Git carries everything needed to run the site. Start each session with `git pull` on `main`, or `git fetch` and a new branch, and push approved work before changing computers.

`_private/`, `_originals/` and `_roadmap/` are ignored by Git and exist only on the owner's Mac. They hold private notes, untouched original photos and an earlier roadmap page. They will be missing on a new computer, and the site does not need them. If they are wanted elsewhere, copy them privately. **Never commit them**, and never run `git clean -x`, which deletes them.

Preview from the project folder, then open http://localhost:8000:

- Mac: `python3 -m http.server 8000 --bind 127.0.0.1`
- Windows, with Python installed: `py -m http.server 8000 --bind 127.0.0.1`

The `sips` image commands in the README work only on a Mac. On Windows, resize with another tool and do not alter the photo in any other way.
