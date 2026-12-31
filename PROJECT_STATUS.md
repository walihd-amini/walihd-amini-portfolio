# Project status

Last updated: December 30, 2026. Update this file with every release.

## Current version

**Version 2.1.2**, published December 30, 2026 at https://walihdamini.com. It includes version 2.1.1, which was never released separately. After publication, the live files were compared with the tested version and matched.

## Completed phases

| Phase | Result |
|---|---|
| 1. Foundation | Modular site, design tokens, reusable components, light and dark mode |
| 2. Visual refinement and core content | Stronger homepage, About, experience, education, recognition and contact; projects hidden |
| 3. Technical expertise | Ten competency categories with search and filters |
| 4. Education and recognition | Current degrees and two awards; certifications hidden |
| 5. Resume Request Center | Request form in place of downloads |
| 6. Quality and launch preparation | SEO, performance, accessibility, privacy review, deployment guide |
| 2.1 | New positioning, fuller About and county experience, redesigned dark mode, two locations |
| 2.1.1 | Move to walihdamini.com |
| 2.1.2 | Direct form submission and visitor analytics |

## What is live

- Homepage with introduction, About, expertise overview, experience by discipline, education, recognition and contact
- Technical Expertise page with searchable, filterable skill cards and evidence labels
- Career History page with seven employers, dates and an overview chart
- Resume Request Center and privacy notice
- Custom 404 page, sitemap, sharing image and structured data

## Services

| Service | Set up | Still to confirm |
|---|---|---|
| **Formspree** | The form posts to the address in `resume/index.html`. Validation, loading, success and failure states were tested with simulated replies. | A real request arriving in the inbox, reply-to working, reCAPTCHA off, form restricted to walihdamini.com |
| **Cloudflare Web Analytics** | Snippet once on each public page. Form entries and search words were not sent in testing. | Visits appearing in the dashboard |
| **Google Search Console** | A Google site verification record is in the domain's DNS. Canonical addresses, `sitemap.xml` and `robots.txt` are correct on the live site. | Ownership shown as verified, `sitemap.xml` submitted, pages indexed |
| **GitHub Pages** | Custom domain and HTTPS working. `www` and the old address redirect. | Nothing |

## Test results for 2.1.2

- Lighthouse 100 in all four categories: four pages on mobile, and the homepage on desktop. Measured locally.
- Form, interaction, keyboard, layout and contrast checks passed in both themes. Safari's engine was also checked.
- The live pages loaded in Chrome without errors.

The scripts used for these tests are not in the repository.

## Outstanding

**To verify**
- [ ] The items under "Still to confirm" above
- [ ] Firefox, Edge, the Safari app, physical phones and a screen reader
- [ ] The sharing image in LinkedIn's Post Inspector

**Known limits**
- Some older browsers may count extra page views in analytics. Ad blockers hide some visitors.
- The header and footer are repeated in each page, so changes must be made in every one.
- Formspree keeps requests until they are deleted in its dashboard.

**Dated upkeep**
- [ ] January 2027: change the master's degree from "Admitted" once the program starts, on the homepage and expertise page
- [ ] January 2027: update the footer year on every page
- [ ] December 2027: update the master's degree again after graduation

## Next steps

1. Finish the service checks above.
2. Make the January updates.
3. Choose and build the first portfolio project from [ROADMAP.md](ROADMAP.md).
4. Turn the project area on when that case study is finished.

## Deferred: project portfolio

The project area is built but hidden, because there are no finished projects to show yet. In place: the project page, discipline, status and context filters, project cards, the case study template and the featured section. Three things keep it hidden: the `projects` line in `_config.yml`, the PROJECTS SWITCH rule in `components.css`, and a `noindex` line. To launch it, follow "Turn projects on" in the README.
