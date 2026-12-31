# Walihd Amini: professional portfolio

The source of https://walihdamini.com, a static website on GitHub Pages. Plain HTML, CSS and JavaScript, with no build step, backend or paid service.

## Preview locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000. Press Control-C to stop.

Internal pages, not published:

- Homepage with projects turned on and sample cards: http://localhost:8000/_templates/preview.html?page=home
- Projects page with sample cards and filters: http://localhost:8000/_templates/preview.html?page=projects
- Component library: http://localhost:8000/_templates/components.html
- Roadmap of planned work: http://localhost:8000/_roadmap/

## Where things are

| Path | Contents |
|---|---|
| `index.html` | Homepage |
| `expertise/index.html` | Searchable skill cards in ten categories |
| `career/index.html` | Career history with dates and the overview chart |
| `resume/index.html` | Resume Request Center |
| `projects/index.html` | Filterable project list, currently not published |
| `projects/PROJECT-NAME/` | One folder per project page, with its own files |
| `assets/css/tokens.css` | Colors, fonts, sizes and spacing |
| `assets/css/base.css`, `components.css` | Layout and reusable components |
| `assets/img/icons.svg` | Icon set for the skill cards |
| `assets/js/` | Theme, navigation, project filter, skill search and resume request form |
| `404.html` | Shown for any missing address. Its links start with `/`, the root of the domain. |
| `CNAME` | Connects the site to `walihdamini.com`. Do not delete or rename it. |
| `sitemap.xml`, `robots.txt` | For search engines |
| `DEPLOYMENT.md` | Publishing checklist and rollback steps |
| `CLAUDE.md` | Rules and context for Claude Code sessions |
| `PROJECT_STATUS.md`, `CHANGELOG.md`, `ROADMAP.md` | Where the project stands, its history and future plans |
| `_config.yml` | Tells GitHub Pages what not to publish |
| `_templates/` | Copy-and-paste components and the project page template |
| `_roadmap/` | Planned projects. Git ignores this folder, so it stays on this Mac. |
| `_private/` | Your private notes. Git ignores this folder, so it is never uploaded. |
| `_originals/` | Untouched original photos. Never edit these. Git ignores this folder, so it stays on this Mac. |

GitHub Pages' standard branch publishing skips folders that start with `_`. Do not add a `.nojekyll` file, or they will be published. Anything that is not ignored by Git, including `_templates/` and `projects/`, can still be read in the public repository.

Back up `_originals/`, `_private/` and `_roadmap/` yourself: Git has no copy of them, and `git clean -x` would delete them.

## Turn projects on

Projects are built but switched off. When the first real case study is ready:

1. In `_config.yml`, delete the `- projects` line.
2. In `assets/css/components.css`, delete the rule under PROJECTS SWITCH at the top.
3. In `projects/index.html`, delete the `noindex` line.
4. Add the project as described below.
5. Add `projects/` and each project page to `sitemap.xml`.

## Add a project

1. Copy `_templates/project-page/` to `projects/PROJECT-NAME/`, using lowercase words and hyphens. Its address becomes `/projects/PROJECT-NAME/`.
2. Fill in the page and delete sections without real material. Remove the `noindex` line.
3. Copy a card from `_templates/components.html` into the `.project-grid` in `projects/index.html`. Point its link and screenshot to `PROJECT-NAME/`.
4. To feature it, paste the same card into `.featured-grid` in `index.html`, with paths starting `projects/PROJECT-NAME/`. The first card is shown largest.
5. Set the card's attributes and make the visible labels match:

| Attribute | Values |
|---|---|
| `data-disciplines` (one or more, separated by spaces) | `business-analytics` `data-analytics` `business-intelligence` `financial-analytics` `artificial-intelligence` `information-technology` `cybersecurity` `operations-management` |
| `data-status` | `completed` `in-progress` `planned` |
| `data-context` | `professional` `academic` `independent` |

Only publish a card with a real screenshot and a finished case study. The featured section and the project filters stay hidden until the first card is added. Planned projects belong in `_roadmap/`.

Never publish employer, CAD, NCIC or other restricted data.

## Add a skill

1. Copy a skill card from `_templates/components.html` into its category in `expertise/index.html`.
2. Give it one evidence label: `professional`, `academic`, `independent` or `learning`. Do not add ratings or percentages.
3. Set `data-disciplines`. The values are the same as for projects, plus `public-safety`.
4. Say what you did with it, and link the employer, project or demo. Search picks up all of the card's text.
5. Add its name to the matching panel in the homepage expertise section.

Filtered views can be shared, for example `/expertise/?discipline=cybersecurity`. To use a software logo, check its owner's rules first, save the file in `assets/img/` and use the logo version of the card.

## Add other content

Copy the matching block from `_templates/components.html` into `index.html`.

- **Experience:** the homepage has one card per employer, grouped by discipline. `career/index.html` holds the dates, a timeline entry and a bar in the overview chart. Update both pages, and use only confirmed titles.
- **Education:** one card per degree, with a status label. Use `completed` or `learning` for the label style.
- **Awards:** one card per award in the recognition section, led by an original photo or one confirmed figure. Supporting documents are optional.
- **Certifications and training:** the section in `index.html` is hidden while empty. Add an item to a group and it appears. Remove ID numbers, home addresses and signatures from documents before publishing them.
- **Resumes:** never published. Visitors ask for one at `resume/`. `.gitignore` also keeps files with "resume" in the name (PDF or Word) out of the repository.

The header and footer are repeated in each page. If you change one, change them all, including the templates.

## Regular upkeep

- **January 2027:** when the master's program starts, change "Admitted" and "beginning January 2027" on the homepage (search for `January 2027`), and "Admitted to the program" on the expertise page.
- **When a job changes:** update the homepage card, `career/index.html`, and `jobTitle` and `worksFor` in the homepage's structured data.
- **When a page is added:** copy the `<head>` of an existing page, then change the title, description, canonical address and `og:` lines, and add the page to `sitemap.xml`.
- **When the headline or headshot changes:** replace `assets/img/social-preview.jpg` (1200 by 630 pixels). It is the image shown when the site is shared.
- **Each year:** update the footer year on every page.

## Resume request form

The form on `resume/index.html` sends each request to Formspree, which emails it to the inbox set in the Formspree account. That inbox should be walihdamini@gmail.com. The requester's address becomes the reply-to address, so you can answer from your inbox. No resume is ever sent automatically.

- **Settings to check in Formspree:** restrict the form to `walihdamini.com`, and turn off reCAPTCHA unless you add its key to the page. Requests are sent in the background, which Formspree's default reCAPTCHA page does not support. Its spam filter stays on.
- **After publishing:** send one request clearly labeled as a test, then check your inbox and spam folder. While the form is restricted to `walihdamini.com`, sending from a local preview shows the error message.
- **Deleting requests:** Formspree keeps them until you delete them in its dashboard. Do this regularly, and whenever someone asks.
- **Changing the form:** its address is the `action` in `resume/index.html`. It is public by design and gives no access to your account. Never add a password or private API key to this repository. If you use another service, update the privacy note on the page.

## Change contact details

Email, LinkedIn and GitHub appear in the footer of every page, and in the homepage contact list, resume request page and structured data (the `application/ld+json` block). Search the whole project for the old value and replace each one. Keep phone numbers and home addresses off the site and out of resume PDFs.

## Website analytics

Visits are measured with Cloudflare Web Analytics. The snippet sits just before `</body>` on every public page, once per page, and on `projects/index.html` for when projects launch. Internal templates leave it out. The identifier in it is public by design.

When you publish a project page or add any other public page, paste this just before `</body>`:

```html
<!-- Cloudflare Web Analytics -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "2a4573ee52f348c6ad63410eb2634ffa"}'></script>
<!-- End Cloudflare Web Analytics -->
```

The privacy text is on the resume request page and linked from every footer. Update it if you change or remove the analytics.

## Domain

The site's address is https://walihdamini.com. It appears in `CNAME`, `sitemap.xml`, `robots.txt`, the canonical and `og:` lines at the top of each page, the homepage's structured data and the project page template. To move the site, search the whole project for `walihdamini.com` and replace each one, then change the domain in GitHub under Settings > Pages.

Links between pages are relative, so they work locally and on any address. Only `404.html` uses links from the root.

## Photos

Keep the original in `_originals/` and put a resized copy in `assets/img/`:

```bash
sips -s format jpeg -s formatOptions 78 --resampleWidth 800 _originals/photo.jpg --out assets/img/photo-800.jpg
```

Then make a smaller AVIF copy, which most browsers will use, and list both in a `<picture>` like the ones in `index.html`:

```bash
sips -s format avif -s formatOptions 65 --resampleWidth 800 _originals/photo.jpg --out assets/img/photo-800.avif
```

The Lifesaving Award photo uses JPEG only and loads with the page, so that it shows in every browser.

Award photographs are only resized and compressed. Do not retouch or AI-enhance them.
