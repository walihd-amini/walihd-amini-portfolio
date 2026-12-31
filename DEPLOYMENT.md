# Publishing and rollback

The live site, https://walihdamini.com, is served from the `main` branch. Nothing changes publicly until `main` is pushed.

## Before publishing

- [ ] Review the site locally in light and dark mode (see README).
- [ ] Confirm every job title and date against the current resume and LinkedIn.
- [ ] In Formspree, confirm that the inbox is verified and the form is restricted to `walihdamini.com`, with reCAPTCHA off.
- [ ] Choose the email address that commits will show. Commits are public. To use GitHub's private address, copy it from GitHub > Settings > Emails, then run `git config user.email "ADDRESS"` in this folder.
- [ ] Check what will be uploaded. The list must not contain `_private/`, `_originals/`, `_roadmap/`, resumes or credentials. `CNAME` must still exist and contain `walihdamini.com`:

```bash
git add --dry-run . && cat CNAME
```

## Publish

Replace `VERSION` with the new version, such as `2.1.1`.

1. Commit on the development branch.

```bash
git add . && git commit -m "Release professional portfolio version VERSION"
```

2. Mark the version that is live now, so it can always be found.

```bash
git fetch origin && git tag before-VERSION origin/main
```

3. Merge into `main` as one step that can be undone. Pull first, because changes made on GitHub, such as `CNAME`, are not on this Mac until you do. You can also push the branch and merge a pull request on GitHub, then skip step 4.

```bash
git switch main && git pull --ff-only && git merge --no-ff portfolio-vVERSION -m "Publish portfolio VERSION"
```

4. Publish.

```bash
git push origin main
```

GitHub Pages usually updates within a few minutes. Progress is shown in the repository's Actions tab.

## After publishing

Site: https://walihdamini.com/

- [ ] In GitHub under Settings > Pages, the custom domain is `walihdamini.com` and "Enforce HTTPS" is on.
- [ ] `http://walihdamini.com`, `https://www.walihdamini.com` and the old `github.io` address all lead to https://walihdamini.com.
- [ ] All four pages open: home, `expertise/`, `career/`, `resume/`.
- [ ] A made-up address, such as `/career/test`, shows the "Page not found" page with its colors and working links.
- [ ] `projects/`, `_templates/components.html`, `README.md`, `DEPLOYMENT.md`, `CLAUDE.md`, `PROJECT_STATUS.md`, `CHANGELOG.md` and `ROADMAP.md` also show "Page not found". This confirms that `_config.yml` works.
- [ ] Photos, theme button, phone menu, copy buttons and skill filters work on a real phone.
- [ ] One resume request, clearly labeled as a test, arrives in the inbox, and replying to it goes to the address entered in the form.
- [ ] Visits appear in the Cloudflare Web Analytics dashboard. They can take a few minutes, and ad blockers hide some.
- [ ] LinkedIn's Post Inspector shows the right sharing image.
- [ ] Optional: add the site to Google Search Console and submit `sitemap.xml`.

## Roll back

For a small problem, fix it and push again. To undo the most recent merge into `main`:

```bash
git revert -m 1 HEAD
```

```bash
git push origin main
```

This adds a new commit and deletes nothing. Do not force-push.

Check that `CNAME` is still there after any rollback. Version 2.1 and earlier use the old `github.io` address in their metadata and 404 page.

Undoing the first launch brings back the original page **with its old contact details**. Prefer fixing forward. Before publishing the new version again after a revert, revert the revert first; merging alone will not bring the changes back.
