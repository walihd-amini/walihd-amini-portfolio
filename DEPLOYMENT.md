# Publishing and rollback

The live site is served from the `main` branch. Nothing changes publicly until `main` is pushed.

## Before publishing

- [ ] Review the site locally in light and dark mode (see README).
- [ ] Confirm every job title and date against the current resume and LinkedIn.
- [ ] Decide whether resume requests use the email draft or Formspree. Turn on Formspree only after a test request arrives in the inbox.
- [ ] Choose the email address that commits will show. Commits are public. To use GitHub's private address, copy it from GitHub > Settings > Emails, then run `git config user.email "ADDRESS"` in this folder.
- [ ] Check what will be uploaded. The list must not contain `_private/`, `_originals/`, `_roadmap/`, resumes or credentials:

```bash
git add --dry-run .
```

## Publish

1. Commit on the development branch.

```bash
git add . && git commit -m "Rebuild portfolio website"
```

2. Mark the version that is live now, so it can always be found.

```bash
git tag before-portfolio-v2 main
```

3. Merge into `main` as one step that can be undone.

```bash
git switch main && git merge --no-ff portfolio-v2 -m "Publish portfolio v2"
```

4. Publish.

```bash
git push origin main
```

GitHub Pages usually updates within a few minutes. Progress is shown in the repository's Actions tab.

## After publishing

Site: https://walihd-amini.github.io/walihd-amini-portfolio/

- [ ] All four pages open: home, `expertise/`, `career/`, `resume/`.
- [ ] A made-up address shows the "Page not found" page.
- [ ] `projects/`, `_templates/components.html`, `README.md` and `DEPLOYMENT.md` also show "Page not found". This confirms that `_config.yml` works.
- [ ] Photos, theme button, phone menu, copy buttons and skill filters work on a real phone.
- [ ] The resume form works from start to finish.
- [ ] LinkedIn's Post Inspector shows the right sharing image.
- [ ] Optional: add the site to Google Search Console and submit `sitemap.xml`. The file at `/robots.txt` is only read at the root of a domain, so it has no effect at this address.

## Roll back

For a small problem, fix it and push again. To undo the most recent merge into `main`:

```bash
git revert -m 1 HEAD
```

```bash
git push origin main
```

This adds a new commit and deletes nothing. Do not force-push.

Undoing the first launch brings back the original page **with its old contact details**. Prefer fixing forward. Before publishing the new version again after a revert, revert the revert first; merging alone will not bring the changes back.
