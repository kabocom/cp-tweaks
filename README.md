# CP Tweaks

Statamic addon with control panel adjustments for kabocom sites. It changes the control panel only, never the frontend. Plain JS and CSS, no build step.

## Why it exists

- **Pasted tables kept a hidden alignment.** Text pasted from Word, Google Docs or web pages can carry alignment. Bard stores it on table cells, the editor shows it, but the frontend never renders it, so the editor and the page disagreed. The addon drops alignment from pasted content. Align with the Bard buttons instead.
- **Bold text in headings was invisible.** Headings and bold text had the same weight in the editor. Headings are now 600, bold inside them 800.

New control panel adjustments for all kabocom sites belong here too.

## Install

The repository is private, so Composer needs GitHub access on every machine that installs it (your machine, CI, server).

In the site's `composer.json`:

```json
"repositories": [
    { "type": "vcs", "url": "https://github.com/kabocom/cp-tweaks" }
]
```

```sh
composer require kabocom/cp-tweaks:^1.0
```

Statamic publishes the files to `public/vendor/cp-tweaks`.

## Release and update

1. Change `resources/js/cp-tweaks.js` or `resources/css/cp-tweaks.css`, commit and push.
2. Tag the release: `git tag v1.0.1 && git push origin v1.0.1`
3. In each site: `composer update kabocom/cp-tweaks`, then commit `composer.lock` (and `public/vendor/cp-tweaks` if the site tracks it).

Existing content is not changed by the addon; it only cleans what is pasted from now on.
